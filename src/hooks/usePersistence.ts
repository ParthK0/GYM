import { useState, useEffect, useCallback } from 'react';
import { supabase, getUserId, isSupabaseConfigured } from '../lib/supabase';

type PersistenceKey = 
  | 'elevate-water-today' 
  | 'elevate-streak-start' 
  | 'elevate-active-view'
  | 'elevate-workout-progress'
  | 'elevate-theme'
  | 'elevate-workout-history'
  | 'elevate-personal-records'
  | 'elevate-weight-logs'
  | 'elevate-progress-photos';

export function usePersistence<T>(key: PersistenceKey, defaultValue: T) {
  const [data, setData] = useState<T>(() => {
    try {
      const local = localStorage.getItem(key);
      if (!local) return defaultValue;
      return JSON.parse(local) as T;
    } catch (error) {
      console.warn(`Invalid persisted value for ${key}. Resetting to default.`, error);
      try {
        localStorage.removeItem(key);
      } catch {
        // Ignore storage cleanup failures.
      }
      return defaultValue;
    }
  });
  const [isSyncing, setIsSyncing] = useState(false);

  // Initial Load from Cloud
  useEffect(() => {
    async function loadFromCloud() {
      if (!isSupabaseConfigured) return;
      
      const userId = await getUserId();
      if (!userId) return;

      setIsSyncing(true);
      const { data: cloudData, error } = await supabase!
        .from('user_data')
        .select('payload')
        .eq('user_id', userId)
        .eq('key', key)
        .single();

      if (cloudData && !error) {
        setData(cloudData.payload);
        localStorage.setItem(key, JSON.stringify(cloudData.payload));
      }
      setIsSyncing(false);
    }

    loadFromCloud();
  }, [key]);

  // Save to Local + Cloud
  const updateData = useCallback(async (newData: T | ((prev: T) => T)) => {
    setData((prev) => {
      const resolvedData = typeof newData === 'function' 
        ? (newData as (prev: T) => T)(prev) 
        : newData;
      
      // Save Local
      try {
        localStorage.setItem(key, JSON.stringify(resolvedData));
      } catch (error) {
        console.warn(`Failed to persist local value for ${key}.`, error);
      }

      // Save Cloud (Async)
      if (isSupabaseConfigured) {
        (async () => {
          const userId = await getUserId();
          if (!userId) return;

          await supabase!
            .from('user_data')
            .upsert({ 
              user_id: userId, 
              key: key, 
              payload: resolvedData,
              updated_at: new Date().toISOString()
            }, { onConflict: 'user_id,key' });
        })();
      }

      return resolvedData;
    });
  }, [key]);

  return [data, updateData, isSyncing] as const;
}
