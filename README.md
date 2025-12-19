# 🎫 Ticket.OS - The Future of Event Access

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

> **Submission** for the Lazorkit + Solana Superteam Bounty

**Ticket.OS** is not just a ticketing app. It is the **Gold Standard** reference implementation for building next-generation mobile experiences on Solana using [Lazorkit](https://docs.lazorkit.com).

We solved the two biggest friction points in Web3 mobile adoption:

1.  **Keys:** Gone. Replaced by biometric Passkeys (FaceID/TouchID).
2.  **Gas:** Invisible. Replaced by Paymasters (Gasless Transactions).

---

## 🎥 Demo Video

[![Watch the Demo](https://img.youtube.com/vi/PLACEHOLDER_VIDEO_ID/maxresdefault.jpg)](https://youtu.be/PLACEHOLDER_VIDEO_ID)

_Click to watch the "Invisible" User Experience in action._

> 📱 Want to try it on your device? Check the **[Releases](../../releases)** page for the latest Android APK.

---

## 🚀 Key Features

- **📱 "Invisible" Authentication:**

  - No seed phrases. No "Connect Wallet" popups.
  - Powered by `@lazorkit/wallet-mobile-adapter`.
  - User logs in with **FaceID**, creating a secure Passkey on the device.

- **⛽ Zero-Gas Purchasing:**

  - Users pay 5 USDC for a ticket, and **0 SOL** for gas.
  - Transactions are sponsored by a **Paymaster** service.
  - The app constructs the transaction with the Merchant as the `feePayer`.

- **🧩 Reusable Monorepo Architecture:**

  - Designed for scale.
  - **Core Logic:** `packages/lazorkit-hooks` (Write once, use in any app).
  - **UI Layer:** `apps/ticket-os` (React Native/Expo).

- **🔄 Dynamic Ticket State:**

  - "My Tickets" tab updates in real-time upon purchase via `TicketContext`.
  - State is persistent across navigation and isolated per user session.

- **🎟️ Secure Access:**
  - Generates verifiable QR Codes offline.
  - Signed with the user's implicit Session Key.

## 🛠️ Tech Stack

- **Mobile:** React Native, Expo SDK 50+, Expo Router v3
- **Language:** TypeScript (Strict Mode)
- **Styling:** NativeWind (Tailwind CSS)
- **Blockchain:** Solana Devnet
- **SDKs:** `@lazorkit/wallet-mobile-adapter`, `@solana/web3.js`

## 📂 Architecture

We use a modern monorepo structure to separate reusable logic from the UI.

```text
/lazorkit-react-native-starter
├── /packages
│   └── /lazorkit-hooks      # 🧠 The Reusable Core (Write once, use anywhere)
│       ├── useAuth.ts       # Passkey Logic
│       ├── useGasless.ts    # Paymaster Logic
│       └── index.ts
│
├── /apps
│   └── /ticket-os           # 📱 The Demo App
│       ├── /app             # Expo Router Screens
│       └── /components      # NativeWind UI
```

---

## 🏃‍♂️ Quick Start

### 1. Installation

This project simulates a monorepo structure. Install dependencies from the root:

```bash
npm install
```

### 2. Configure Environment

(Optional) Create a `.env` in `apps/ticket-os` or rely on defaults for Devnet.

```bash
EXPO_PUBLIC_RPC_URL=https://api.devnet.solana.com
EXPO_PUBLIC_PAYMASTER_URL=https://kora.devnet.lazorkit.com
```

### 3. Run the App

```bash
cd apps/ticket-os
npx expo start
```

- **Hit `i`** for iOS Simulator
- **Hit `a`** for Android Emulator

> **Note for Simulators:** The Lazorkit Wallet Adapter normally requires a native environment with the wallet installed. We have implemented a **Smart Demo Mode** that detects if the adapter is missing (common in simulators) and switches to a mock flow so you can verify the UI and logic seamlessly.

---

## 📚 Developer Guide

We built this refrence implementation to teach. Check out the internals:

- [**Building a Passkey Wallet**](./tutorials/passkey-wallet.md) → How we used `useWallet()` inside `packages/lazorkit-hooks/useAuth.ts`.
- [**Implementing Gasless Tx**](./tutorials/gasless-transactions.md) → How we used `feePayer` in `packages/lazorkit-hooks/useGasless.ts`.

---

_Built with ❤️ for the Lazorkit Community._
