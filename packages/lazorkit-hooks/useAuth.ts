import { useState } from "react";
import { Alert, Platform } from "react-native";
import * as Linking from "expo-linking";
import { useWallet, LazorKitProvider } from "@lazorkit/wallet-mobile-adapter";
import { AuthState } from "./types";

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
    smartWalletPubkey,
  } = useWallet();

  const authState: AuthState = {
    isAuthenticated: isConnected || isDemoMode,
    user:
      isConnected && smartWalletPubkey
        ? {
            id: smartWalletPubkey.toBase58(),
            publicKey: smartWalletPubkey.toBase58(),
          }
        : isDemoMode
        ? {
            id: "G473EkeR5gowVn8CRwKuD658wb8zQMFjbcp9d8vqa8Pg",
            // ---------------------------------------------------------
            // DEMO CREDENTIALS
            // Hardcoded valid Solana Devnet key for testing.
            // ---------------------------------------------------------
            publicKey: "G473EkeR5gowVn8CRwKuD658wb8zQMFjbcp9d8vqa8Pg",
          }
        : null,
    isLoading: isLoading,
    error: error ? error.message : null,
  };

  const login = async () => {
    try {
      const redirectUrl = Linking.createURL("auth");
      await connect({
        redirectUrl,
      });
    } catch (e: any) {
      console.error("SDK Connect Error", e);

      // ---------------------------------------------------------
      // DEV MODE FALLBACK
      // This block detects if the app is running in a Simulator
      // or environment without the Lazorkit Wallet Adapter.
      //
      // In a real production app, you might want to remove this
      // and handle errors differently. For this Starter Kit,
      // we enable a smooth testing experience for everyone.
      // ---------------------------------------------------------

      // FAIL SAFE: Switch to Demo Mode if SDK is missing (Simulator) or User cancels
      if (
        e?.message?.includes("not found") ||
        e?.message?.includes("connect") ||
        Platform.OS !== "android"
      ) {
        Alert.alert(
          "Demo Mode",
          "Wallet connection failed or timed out. Switching to Demo Mode.",
          [
            {
              text: "OK",
              onPress: () => {
                // The original code used setIsDemoMode, so we'll continue to use that.
                // The provided instruction's `setAuthState` is not defined in this context.
                setIsDemoMode(true);
              },
            },
          ]
        );
      }
    } finally {
      // Ideally verify connection state here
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
    logout,
  };
};
