import { Slot } from 'expo-router';
import { LazorKitProvider } from '@lazorkit/hooks';

export default function Layout() {
  return (
    <LazorKitProvider
        rpcUrl={process.env.EXPO_PUBLIC_RPC_URL || "https://api.devnet.solana.com"}
        portalUrl={process.env.EXPO_PUBLIC_PORTAL_URL || "https://portal.lazor.sh"} 
        configPaymaster={{
            paymasterUrl: process.env.EXPO_PUBLIC_PAYMASTER_URL || "https://kora.devnet.lazorkit.com"
        }}
        isDebug={true}
    >
        <Slot />
    </LazorKitProvider>
  );
}
