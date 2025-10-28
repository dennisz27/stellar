// lib/context.ts
import React, { createContext, useContext, useEffect, useState } from 'react';
import { load, save } from './storage';
import { Alert } from 'react-native';
import uuid from 'react-native-uuid';

export type TreeStage = 'seed' | 'sprout' | 'tree';

export type Tree = {
  id: string;
  name?: string;
  stage: TreeStage;
  plantedAt: number;
  lastWateredAt?: number;
  growth: number; // 0..100
  xp: number;
  color?: string;
};

type AppState = {
  trees: Tree[];
  streak: number;
  lastActiveDay?: string;
  plantSeed: (name?: string) => Promise<void>;
  waterTree: (id: string) => Promise<void>;
  growTreeById: (id: string, amount: number) => void;
  restore: () => Promise<void>;
  resetAll: () => Promise<void>;
};

const DEFAULTS = {
  trees: [] as Tree[],
  streak: 0,
};

const STORAGE_KEY = 'app_state_v1';

const AppContext = createContext<AppState | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [trees, setTrees] = useState<Tree[]>(DEFAULTS.trees);
  const [streak, setStreak] = useState<number>(0);
  const [lastActiveDay, setLastActiveDay] = useState<string | undefined>(undefined);

  useEffect(() => {
    restore();
  }, []);

  useEffect(() => {
    // persist automatically (debounce or throttle in real app)
    save(STORAGE_KEY, { trees, streak, lastActiveDay });
  }, [trees, streak, lastActiveDay]);

  async function restore() {
    const saved = await load(STORAGE_KEY, null);
    if (saved) {
      setTrees(saved.trees ?? []);
      setStreak(saved.streak ?? 0);
      setLastActiveDay(saved.lastActiveDay);
    }
  }

  async function plantSeed(name?: string) {
    const newTree: Tree = {
      id: String(uuid.v4()),
      name: name ?? 'My Tree',
      stage: 'seed',
      plantedAt: Date.now(),
      lastWateredAt: undefined,
      growth: 0,
      xp: 0,
    };
    setTrees((t) => [newTree, ...t]);
  }

  async function waterTree(id: string) {
    setTrees((prev) =>
      prev.map((tr) => {
        if (tr.id !== id) return tr;
        const now = Date.now();
        const newGrowth = Math.min(100, tr.growth + 12);
        const xpGain = 5;
        const newStage: TreeStage =
          newGrowth >= 100 ? 'tree' : newGrowth >= 40 ? 'sprout' : 'seed';
        return {
          ...tr,
          lastWateredAt: now,
          growth: newGrowth,
          xp: tr.xp + xpGain,
          stage: newStage,
        };
      })
    );
  }

  function growTreeById(id: string, amount: number) {
    setTrees((prev) =>
      prev.map((tr) => {
        if (tr.id !== id) return tr;
        const newGrowth = Math.min(100, tr.growth + amount);
        const newStage: TreeStage =
          newGrowth >= 100 ? 'tree' : newGrowth >= 40 ? 'sprout' : 'seed';
        return { ...tr, growth: newGrowth, stage: newStage, xp: tr.xp + Math.round(amount / 2) };
      })
    );
  }

  async function resetAll() {
    Alert.alert('Reset', 'Clear all your trees and progress?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset',
        style: 'destructive',
        onPress: async () => {
          setTrees([]);
          setStreak(0);
          setLastActiveDay(undefined);
          await save(STORAGE_KEY, { trees: [], streak: 0, lastActiveDay: undefined });
        },
      },
    ]);
  }

  return (
    <AppContext.Provider
      value={{
        trees,
        streak,
        lastActiveDay,
        plantSeed,
        waterTree,
        growTreeById,
        restore,
        resetAll,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
