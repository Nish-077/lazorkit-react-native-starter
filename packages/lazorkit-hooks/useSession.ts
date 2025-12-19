import { useState } from "react";

export const useSession = () => {
  const [qrData, setQrData] = useState<string | null>(null);

  /*
   * This function mocks the "Session Key" flow. In a real-world Ticket.OS:
   * 1. The user's Passkey would sign a short-lived "Session Key".
   * 2. This session key is stored on-device.
   * 3. We use that key to sign the QR payload (ticketId + timestamp) locally.
   * This proves ownership WITHOUT needing the user to FaceID every time they show a ticket.
   */
  const generateTicketQR = async (
    ticketId: string,
    userId: string
  ): Promise<string> => {
    setQrData(null); // Reset prev state
    // Logic:
    // 1. Create a payload: { ticketId, userId, timestamp }
    // 2. Sign it with the session key (Mock signature for now)

    const timestamp = Date.now();
    const payload = JSON.stringify({ ticketId, userId, timestamp });

    // ---------------------------------------------------------
    // DEV MODE SIGNATURE
    // In a real app, you would use a cryptographic library
    // (like @solana/web3.js or Ed25519) to sign this payload
    // with a private Session Key stored in SecureStorage.
    // ---------------------------------------------------------
    const mockSignature = `sig_${timestamp}_${userId.substring(0, 4)}`;

    const fullQrPayload = JSON.stringify({
      payload,
      signature: mockSignature,
    });

    setQrData(fullQrPayload);
    return fullQrPayload;
  };

  return {
    generateTicketQR,
    qrData,
  };
};
