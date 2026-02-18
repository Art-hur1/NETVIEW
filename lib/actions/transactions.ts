"use server"
import { createClient } from "@/lib/supabase/server";
import { Transaction } from "@/types";

/**
 * Server Action to fetch the latest transactions for a user.
 * This is used for the Live Activity Feed.
 */
export async function getLatestTransactions(userId: string, limit: number = 10) {
  const supabase = await createClient();
  
  if (!supabase) {
    console.warn("Supabase client missing in getLatestTransactions. Returning empty array.");
    return [];
  }
  
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
    
  if (error) {
    console.error("Error fetching latest transactions:", error);
    throw new Error("Failed to fetch latest transactions");
  }
  
  return (data as Transaction[]) || [];
}
