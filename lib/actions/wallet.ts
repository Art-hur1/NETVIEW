"use server"
import { createClient } from "@/lib/supabase/server";
import { calculateBalance } from "@/lib/utils/calculateBalance";

/**
 * Server Action to fetch the current wallet balance for a user.
 */
export async function getWalletBalance(userId: string) {
  const supabase = await createClient();
  
  if (!supabase) {
    console.warn("Supabase client missing in getWalletBalance. Returning empty balance.");
    return 0;
  }
  
  const { data: transactions, error } = await supabase
    .from('transactions')
    .select('*')
    .eq('user_id', userId)
    .eq('status', 'succeeded');
    
  if (error) {
    console.error("Error fetching balance:", error);
    throw new Error("Failed to fetch balance");
  }
  
  return calculateBalance(transactions || []);
}
