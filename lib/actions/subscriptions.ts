"use server"
import { createClient } from "@/lib/supabase/server";

/**
 * Server Action to fetch the active subscriptions count for a user.
 * If asCreator is true, it fetches the count of users subscribed TO this user.
 * If asCreator is false, it fetches the count of users this user is subscribed TO.
 */
export async function getSubscriptionsCount(userId: string, asCreator: boolean = false) {
  const supabase = await createClient();
  
  if (!supabase) {
    console.warn("Supabase client missing in getSubscriptionsCount. Returning 0.");
    return 0;
  }
  
  const query = supabase
    .from('subscriptions')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'active');

  if (asCreator) {
    query.eq('creator_id', userId);
  } else {
    query.eq('fan_id', userId);
  }

  const { count, error } = await query;
    
  if (error) {
    console.error("Error fetching subscriptions count:", error);
    throw new Error("Failed to fetch subscriptions count");
  }
  
  return count || 0;
}
