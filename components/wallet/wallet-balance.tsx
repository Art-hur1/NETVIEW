import { WalletBalanceClient } from "./wallet-balance-client";
import { getWalletBalance } from "@/lib/actions/wallet";

interface WalletBalanceProps {
  userId: string;
  isCreator: boolean;
}

/**
 * WalletBalance Server Component
 * Fetches the initial balance on the server and passes it to the client component.
 */
export default async function WalletBalance({ userId, isCreator }: WalletBalanceProps) {
  try {
    const initialBalance = await getWalletBalance(userId);
    
    return (
      <WalletBalanceClient 
        initialBalance={initialBalance} 
        userId={userId} 
        isCreator={isCreator} 
      />
    );
  } catch (error) {
    // Basic fallback for server-side error
    return (
      <div className="p-4 rounded-lg border border-red-900/50 bg-red-950/20">
        <p className="text-sm text-red-500 font-medium">Unable to load balance</p>
      </div>
    );
  }
}
