import React, { useState } from "react";
import {
  Connection,
  PublicKey,
  Transaction,
  SystemProgram,
  LAMPORTS_PER_SOL,
} from "@solana/web3.js";

// Clean interface for Paymaster interaction
interface PaymasterResponse {
  success: boolean;
  signature?: string;
  error?: string;
}

export const useGasless = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  // We use a "Paymaster" pattern here. The user proposes a transaction (like buying a ticket),
  // but instead of signing and paying for gas themselves, we send the *unsigned* (or partially signed)
  // transaction to our backend. The backend (Paymaster) validates the request, signs it with a
  // fee-payer key, and submits it to the chain.
  const executeBuyTicket = async (
    userPublicKey: string,
    price: number
  ): Promise<PaymasterResponse> => {
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // 1. Setup Connection (Devnet)
      const connection = new Connection(
        "https://api.devnet.solana.com",
        "confirmed"
      );

      console.log("Gasless Transaction Buyer:", userPublicKey); // Debugging

      if (!userPublicKey || userPublicKey.includes("Demo")) {
        throw new Error(`Invalid User Public Key: ${userPublicKey}`);
      }

      let buyer: PublicKey;
      try {
        buyer = new PublicKey(userPublicKey);
      } catch (pkError) {
        throw new Error(`Malformed Public Key string: ${userPublicKey}`);
      }

      // ---------------------------------------------------------
      // MERCHANT WALLET
      // This is a dummy Devnet address ("mvines...") often used for testing.
      // In production, this would be your app's Treasury or Paymaster wallet.
      // ---------------------------------------------------------
      const merchant = new PublicKey(
        "mvines9iiHiQTysrwkJjGf2gb9Ex9jXJX8ns3qnC7Tk"
      );

      // 2. Construct REAL Solana Transaction
      // We create a transfer instruction just to prove we can build it.
      // In a real Ticket app, this might be a helper to mint an NFT.
      const transferIx = SystemProgram.transfer({
        fromPubkey: buyer,
        toPubkey: merchant,
        lamports: Math.floor(price * LAMPORTS_PER_SOL), // simplistic conversion for demo
      });

      const { blockhash } = await connection.getLatestBlockhash();

      const transaction = new Transaction({
        recentBlockhash: blockhash,
        feePayer: merchant, // KEY: The merchant (Paymaster) pays the fee!
      }).add(transferIx);

      // 3. Serialize the transaction (without signatures yet, or with user signature if needed)
      // For this demo, we assume the backend handles the heavy lifting of gathering signatures
      // via a session key or similar.
      const serializedTx = transaction.serialize({
        requireAllSignatures: false,
      });
      const base64Tx = serializedTx.toString("base64");

      console.log("Generated Transaction for Paymaster:", base64Tx);

      // 4. Send to Mock Paymaster
      const result = await mockPaymasterApi(base64Tx);

      setSuccess(result.success);
      return result;
    } catch (err: any) {
      console.error("Gasless Transaction Failed:", err);
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    executeBuyTicket,
    isLoading,
    error,
    success,
  };
};

// Mock Backend Implementation
const mockPaymasterApi = async (
  txBase64: string
): Promise<PaymasterResponse> => {
  return new Promise((resolve) => {
    // ---------------------------------------------------------
    // MOCK PAYMASTER
    // This function simulates sending the transaction to a
    // real backend (Paymaster) which would sign it with the
    // feePayer key and submit it to the chain.
    //
    // In production, this would be a real API call.
    // ---------------------------------------------------------
    setTimeout(() => {
      // Simulate validation and submission
      console.log("Paymaster received:", txBase64.substring(0, 20) + "...");
      resolve({
        success: true,
        signature: "4A5s...mockSignature...123",
      });
    }, 2000);
  });
};
