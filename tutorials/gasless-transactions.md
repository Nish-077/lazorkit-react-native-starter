# ⛽ Tutorial: Implementing Gasless Transactions

This guide explains how **Ticket.OS** allows users to buy tickets without holding SOL for gas fees.

## The Goal

Abstract away the blockchain complexity. The user sees "Buy Ticket (5 USDC)", and they pay exactly that (or 0 if free). No "Insufficient SOL" errors.

## The Code: `useGasless.ts`

### The Concept: Paymasters

A Paymaster is a backend service that signs transactions as the `feePayer`. We send the transaction to them, they pay the gas, and the transaction goes on-chain.

> **⚠️ Important Distinction:** "Paymaster" ≠ "Relayer".
>
> - **Order of Signing:** The User sings first (authorizing the action). The Paymaster signs second (authorizing the payment).
> - The User's signature _must_ be present before the Paymaster will sign.

### Step 1: Construct the Transaction

We use standard `@solana/web3.js` to build the instruction.

```typescript
const transferIx = SystemProgram.transfer({
  fromPubkey: buyer,
  toPubkey: merchant,
  lamports: price * LAMPORTS_PER_SOL,
});

const transaction = new Transaction({
  recentBlockhash: blockhash,
  feePayer: merchant, // <--- CRITICAL: The merchant/paymaster pays!
}).add(transferIx);
```

### Step 2: Send to Paymaster (Mocked in Ticket.OS)

In production, you would POST the serialized transaction to your Paymaster API.

```typescript
const serializedTx = transaction.serialize({ requireAllSignatures: false });
const base64Tx = serializedTx.toString("base64");

// Send to backend
const response = await fetch("https://api.myapp.com/paymaster", {
  method: "POST",
  body: JSON.stringify({ tx: base64Tx }),
});
```

### Step 3: Update UI State

Once the Paymaster returns success, we instantly update the local `TicketContext` so the user sees their new ticket immediately without waiting for chain confirmation polling.

```typescript
if (result.success) {
  addTicket(event, user.id); // Immediate UI feedback
}
```

### Note on Lazorkit SDK

The Lazorkit SDK handles Smart Wallet interactions which inherently support sponsored transactions via the Bundler. This tutorial demonstrates the manual construction to help you understand the _mechanics_ of who pays the fee.
