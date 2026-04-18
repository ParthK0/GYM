import { usePersistence } from './usePersistence';
import { useMemo, useCallback } from 'react';
import type { WorkoutHistoryEntry, PersonalRecord, CompletedSetLog } from '../types';

export function useWorkoutHistory() {
  const [history, setHistory] = usePersistence<WorkoutHistoryEntry[]>('elevate-workout-history', []);
  const [personalRecords, setPersonalRecords] = usePersistence<PersonalRecord[]>('elevate-personal-records', []);

  const logWorkout = useCallback((entry: WorkoutHistoryEntry) => {
    setHistory(prev => {
      // Prevent duplicate entries for the same date
      const existing = prev.findIndex(e => e.date === entry.date);
      if (existing !== -1) {
        const updated = [...prev];
        updated[existing] = entry;
        return updated;
      }
      return [entry, ...prev];
    });
  }, [setHistory]);

  const checkAndUpdatePRs = useCallback((logs: CompletedSetLog[]) => {
    const newPRs: PersonalRecord[] = [];

    logs.forEach(log => {
      if (log.weight <= 0) return;

      setPersonalRecords(prev => {
        const existingPR = prev.find(pr => pr.exerciseName === log.exerciseName);
        if (!existingPR || log.weight > existingPR.weight) {
          const newPR: PersonalRecord = {
            exerciseName: log.exerciseName,
            weight: log.weight,
            reps: log.reps,
            date: new Date().toISOString(),
            previousBest: existingPR?.weight ?? null,
          };
          newPRs.push(newPR);

          if (existingPR) {
            return prev.map(pr => pr.exerciseName === log.exerciseName ? newPR : pr);
          }
          return [...prev, newPR];
        }
        return prev;
      });
    });

    return newPRs;
  }, [setPersonalRecords]);

  // Calendar heatmap data: { [date]: completedSets }
  const heatmapData = useMemo(() => {
    const map: Record<string, number> = {};
    history.forEach(entry => {
      const dateKey = new Date(entry.date).toISOString().split('T')[0];
      map[dateKey] = entry.completedSets;
    });
    return map;
  }, [history]);

  // Streak calculation
  const currentStreak = useMemo(() => {
    if (history.length === 0) return 0;

    const sorted = [...history]
      .filter(e => e.completedSets > 0)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    if (sorted.length === 0) return 0;

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < sorted.length; i++) {
      const entryDate = new Date(sorted[i].date);
      entryDate.setHours(0, 0, 0, 0);
      const expectedDate = new Date(today);
      expectedDate.setDate(today.getDate() - i);

      if (entryDate.getTime() === expectedDate.getTime()) {
        streak++;
      } else if (i === 0 && entryDate.getTime() === expectedDate.getTime() - 86400000) {
        // Yesterday is also valid for starting a streak
        streak++;
      } else {
        break;
      }
    }

    return streak;
  }, [history]);

  // Total volume this week
  const weeklyVolume = useMemo(() => {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    return history
      .filter(entry => new Date(entry.date) >= startOfWeek)
      .reduce((sum, entry) => sum + entry.totalVolume, 0);
  }, [history]);

  return {
    history,
    personalRecords,
    logWorkout,
    checkAndUpdatePRs,
    heatmapData,
    currentStreak,
    weeklyVolume,
  };
}
