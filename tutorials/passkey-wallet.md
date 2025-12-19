# 🔐 Tutorial: Building a Passkey Wallet in React Native

This guide explains how we built the "Invisible Auth" flow in **Ticket.OS** using Lazorkit.

## The Goal

Eliminate seed phrases. Users should login with simple biometrics (FaceID/TouchID), which under the hood creates a secure cryptographic key pair (Passkey).

## The Code: `useAuth.ts`

We encapsulated the logic in a reusable hook at `packages/lazorkit-hooks/useAuth.ts`.

### Step 1: Install the SDK

```bash
npm install @lazorkit/wallet-mobile-adapter @solana/web3.js
```

### Step 2: Setup the Provider (Crucial)

Wrap your app root with the `LazorKitProvider`. Without this, the hooks will crash.

```tsx
// app/_layout.tsx
<LazorKitProvider rpcUrl="..." portalUrl="...">
  <Slot />
</LazorKitProvider>
```

### Step 3: The `useWallet` Hook

Lazorkit provides a React hook that handles the heavy lifting.

```typescript
import { useWallet } from "@lazorkit/wallet-mobile-adapter";

// Inside your component/hook
const { connect, isConnected, smartWalletPubkey } = useWallet();
```

### Step 4: Triggering Login

When the user taps "Get Started", we call `connect()`.

```typescript
const login = async () => {
  await connect({
    redirectUrl: "ticketos://auth", // Your app's deep link scheme
  });
};
```

This triggers the native OS Passkey prompt. If successful:

1.  A Passkey is found or created.
2.  The `smartWalletPubkey` state is updated with the user's address.
3.  `isConnected` becomes true.

### Step 5: Session Management

We also implemented a persistent **Logout** and **Demo Mode** fallback to ensure a smooth dev experience.

- **Logout:** Calls `disconnect()` from the Wallet Adapter.
- **Demo Mode:** If the app detects it is running in a Simulator (where biometrics might fail), it allows a fallback to a mock "Demo User" so you can still test the UI flows.

```typescript
const logout = async () => {
  try {
    if (isDemoMode) setIsDemoMode(false);
    else await disconnect();
  } catch (e) {
    console.error("Logout Error", e);
  }
};
```

### Why Reuse?

By putting this in `packages/lazorkit-hooks`, we can drop this `useAuth` hook into _any_ other app in our ecosystem (e.g. an "Event Organizer" admin app) and instantly have FaceID login.
