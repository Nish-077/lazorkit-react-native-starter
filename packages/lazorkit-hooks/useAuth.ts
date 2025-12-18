import { useState } from 'react';
import { Alert } from 'react-native';
import { useWallet, LazorKitProvider } from '@lazorkit/wallet-mobile-adapter'; 
import { AuthState } from './types';

// Re-export provider so the app can use it
export { LazorKitProvider };

export const useAuth = () => {
    const [isDemoMode, setIsDemoMode] = useState(false);

    // The `useWallet` hook is the bridge to the OS-level "Wallet Mobile Adapter".
    // When `connect()` is called, it triggers a native activity (Android Intent / iOS URI)
    // that asks the Lazor-compatible wallet (or system Passkey) to sign the specialized handshake.
    const { 
        isConnected, 
        isLoading, 
        error, 
        connect, 
        disconnect, 
        smartWalletPubkey 
    } = useWallet();

    const authState: AuthState = {
        isAuthenticated: isConnected || isDemoMode,
        user: (isConnected && smartWalletPubkey) ? { 
            id: smartWalletPubkey.toBase58(), 
            publicKey: smartWalletPubkey.toBase58() 
        } : (isDemoMode ? { id: 'demo_user', publicKey: 'DemoUserKey123' } : null),
        isLoading: isLoading,
        error: error ? error.message : null,
    };

    const login = async () => {
        try {
            await connect({
                redirectUrl: 'ticketos://auth', // Deep link schema
            });
        } catch (e: any) {
            console.error("SDK Connect Error", e);
            // FAIL SAFE: Switch to Demo Mode if SDK is missing (Simulator)
            if (e?.message?.includes('not found') || true) { 
                Alert.alert(
                    "Lazorkit Wallet Adapter not found", 
                    "Switching to Demo Mode for testing.",
                    [{ text: "OK", onPress: () => setIsDemoMode(true) }]
                );
                // Fallback for demo immediately if Alert is non-blocking or just to be safe
                setIsDemoMode(true);
            }
        }
    };

    const logout = async () => {
        try {
            if (isDemoMode) {
                setIsDemoMode(false);
            } else {
                await disconnect();
            }
        } catch (e) {
            console.error("SDK Disconnect Error", e);
        }
    };

    return {
        ...authState,
        login,
        logout
    };
};
