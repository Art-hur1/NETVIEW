import WalletClient from "./wallet-client";
import WalletBalance from "@/components/wallet/wallet-balance";
import { MOCK_CREATOR } from "@/lib/mock-data";

/**
 * Wallet Page (Server Component)
 * This is the entry point for the wallet section.
 * It passes the real-time WalletBalance component to the client-side layout.
 */
export default async function WalletPage() {
  // In a real app, we would get the user ID from the session
  // For this mock implementation, we'll use the creator ID
  const userId = MOCK_CREATOR.id; 
  const isCreator = true; 

  return (
    <WalletClient 
      balanceComponent={
        <WalletBalance userId={userId} isCreator={isCreator} />
      } 
    />
  );
}
