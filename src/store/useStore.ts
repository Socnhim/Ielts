'use client';

import { create } from 'zustand';
import { User } from '@/types';

interface AppState {
  user: User | null;
  setUser: (user: User | null) => void;

  // Test state
  currentAnswers: Record<string, string>;
  flaggedQuestions: Set<string>;
  setAnswer: (questionId: string, answer: string) => void;
  toggleFlag: (questionId: string) => void;
  clearTestState: () => void;

  // UI state
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}

export const useStore = create<AppState>((set) => ({
  user: {
    id: 'demo-user',
    email: 'student@ielts.com',
    name: 'Demo Student',
    avatar: null,
    role: 'STUDENT',
    band: 6.5,
    targetBand: 7.5,
    targetDate: '2025-09-01',
    xp: 2450,
    streak: 7,
    isPremium: false,
  },
  setUser: (user) => set({ user }),

  currentAnswers: {},
  flaggedQuestions: new Set(),
  setAnswer: (questionId, answer) =>
    set((state) => ({
      currentAnswers: { ...state.currentAnswers, [questionId]: answer },
    })),
  toggleFlag: (questionId) =>
    set((state) => {
      const newFlags = new Set(state.flaggedQuestions);
      if (newFlags.has(questionId)) {
        newFlags.delete(questionId);
      } else {
        newFlags.add(questionId);
      }
      return { flaggedQuestions: newFlags };
    }),
  clearTestState: () => set({ currentAnswers: {}, flaggedQuestions: new Set() }),

  sidebarOpen: true,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}));
