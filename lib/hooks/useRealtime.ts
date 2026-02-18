"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { RealtimePostgresChangesPayload } from "@supabase/supabase-js";

/**
 * Reusable hook to subscribe to real-time changes in a Supabase table.
 * 
 * @param table - The table name to listen to.
 * @param callback - Function to execute when a change occurs.
 * @param event - The type of event to listen for ('INSERT', 'UPDATE', 'DELETE', or '*'). Defaults to '*'.
 * @param schema - The database schema. Defaults to 'public'.
 */
export function useRealtime<T extends { [key: string]: any }>(
  table: string,
  callback: (payload: RealtimePostgresChangesPayload<T>) => void,
  event: 'INSERT' | 'UPDATE' | 'DELETE' | '*' = '*',
  schema: string = 'public'
) {
  const supabase = createClient();

  useEffect(() => {
    if (!supabase) return;

    const channel = supabase
      .channel(`realtime_${table}_${event}`)
      .on(
        'postgres_changes',
        {
          event: event,
          schema: schema,
          table: table,
        },
        (payload) => {
          callback(payload as RealtimePostgresChangesPayload<T>);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [table, event, schema, callback, supabase]);
}
