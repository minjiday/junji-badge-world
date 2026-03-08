import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { BADGE_TEMPLATES } from '../constants/badges';
import { DEFAULT_ACTIONS } from '../constants/defaultActions';
import { BASE_CATEGORIES } from '../constants/categories';
import { syncBadges, createInitialBadges, mergeBadgeTemplates } from '../utils/badges';
import { createId } from '../utils/id';
import {
  ActionLog,
  AppState,
  HabitAction,
  UserGoal,
  Badge,
} from '../types/models';
import { AppTheme, darkTheme, lightTheme } from '../theme';

const STORAGE_KEY = 'junji-badge-world/state';

type ActionInput = Omit<HabitAction, 'id' | 'isDefault'> & { id?: string; isDefault?: boolean };
type LogInput = {
  actionId: string;
  titleSnapshot: string;
  rewardSnapshot: number;
  categorySnapshot: string;
  memo?: string;
  createdAt?: string;
  id?: string;
};

type AppAction =
  | { type: 'HYDRATE'; payload: Partial<AppState> }
  | { type: 'COMPLETE_ONBOARDING' }
  | { type: 'UPSERT_ACTION'; payload: ActionInput }
  | { type: 'DELETE_ACTION'; payload: { actionId: string } }
  | { type: 'ADD_LOG'; payload: LogInput }
  | { type: 'UPDATE_LOG'; payload: ActionLog }
  | { type: 'DELETE_LOG'; payload: { logId: string } }
  | { type: 'SET_GOALS'; payload: UserGoal }
  | { type: 'ADD_CATEGORY'; payload: { category: string } }
  | { type: 'REMOVE_CATEGORY'; payload: { category: string } }
  | { type: 'SET_THEME'; payload: { themeMode: 'light' | 'dark' } }
  | { type: 'CLEAR_BADGE_QUEUE' }
  | { type: 'RESET_DATA' };

function createInitialState(): AppState {
  return {
    settings: {
      hasCompletedOnboarding: false,
      themeMode: 'light',
    },
    goals: {
      dailyRewardGoal: 500,
      dailyActionCountGoal: 3,
    },
    actions: DEFAULT_ACTIONS,
    logs: [],
    badges: createInitialBadges(),
    customCategories: [],
    pendingBadgeIds: [],
  };
}

function sanitizeState(state: AppState) {
  return {
    ...state,
    pendingBadgeIds: [],
  };
}

function resolveBadges(badges: Badge[], logs: ActionLog[], goals: UserGoal) {
  return syncBadges(mergeBadgeTemplates(badges), logs, goals);
}

function reduceWithBadges(state: AppState, updates: Partial<AppState>) {
  const nextState = { ...state, ...updates };
  const badgeSync = resolveBadges(nextState.badges, nextState.logs, nextState.goals);
  return {
    ...nextState,
    badges: badgeSync.badges,
    pendingBadgeIds: badgeSync.newUnlockIds.length
      ? [...state.pendingBadgeIds, ...badgeSync.newUnlockIds]
      : nextState.pendingBadgeIds,
  };
}

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'HYDRATE': {
      const base = createInitialState();
      const hydrated: AppState = {
        ...base,
        ...action.payload,
        settings: {
          ...base.settings,
          ...action.payload.settings,
        },
        goals: {
          ...base.goals,
          ...action.payload.goals,
        },
        actions: action.payload.actions ?? base.actions,
        logs: action.payload.logs ?? base.logs,
        badges: mergeBadgeTemplates(action.payload.badges ?? BADGE_TEMPLATES),
        customCategories: action.payload.customCategories ?? base.customCategories,
        pendingBadgeIds: [],
      };
      return reduceWithBadges(hydrated, {});
    }
    case 'COMPLETE_ONBOARDING':
      return {
        ...state,
        settings: {
          ...state.settings,
          hasCompletedOnboarding: true,
        },
      };
    case 'UPSERT_ACTION': {
      const actionId = action.payload.id ?? createId('action');
      const nextAction: HabitAction = {
        id: actionId,
        title: action.payload.title.trim(),
        category: action.payload.category,
        reward: Math.max(0, Number(action.payload.reward) || 0),
        repeatable: action.payload.repeatable,
        dailyLimit: action.payload.repeatable
          ? Math.max(1, Number(action.payload.dailyLimit) || 1)
          : 1,
        icon: action.payload.icon.trim() || '✨',
        isDefault: action.payload.isDefault ?? false,
      };

      const exists = state.actions.some((item) => item.id === actionId);
      const actions = exists
        ? state.actions.map((item) => (item.id === actionId ? nextAction : item))
        : [nextAction, ...state.actions];
      const customCategories = BASE_CATEGORIES.includes(nextAction.category as never)
        ? state.customCategories
        : Array.from(new Set([...state.customCategories, nextAction.category]));

      return {
        ...state,
        actions,
        customCategories,
      };
    }
    case 'DELETE_ACTION':
      return {
        ...state,
        actions: state.actions.filter((item) => item.id !== action.payload.actionId),
      };
    case 'ADD_LOG': {
      const nextLog: ActionLog = {
        id: action.payload.id ?? createId('log'),
        actionId: action.payload.actionId,
        titleSnapshot: action.payload.titleSnapshot.trim(),
        rewardSnapshot: Math.max(0, Number(action.payload.rewardSnapshot) || 0),
        categorySnapshot: action.payload.categorySnapshot,
        memo: action.payload.memo?.trim(),
        createdAt: action.payload.createdAt ?? new Date().toISOString(),
      };
      return reduceWithBadges(state, {
        logs: [nextLog, ...state.logs],
      });
    }
    case 'UPDATE_LOG':
      return reduceWithBadges(state, {
        logs: state.logs.map((log) => (log.id === action.payload.id ? action.payload : log)),
      });
    case 'DELETE_LOG':
      return reduceWithBadges(state, {
        logs: state.logs.filter((log) => log.id !== action.payload.logId),
      });
    case 'SET_GOALS':
      return reduceWithBadges(state, {
        goals: {
          dailyRewardGoal: Math.max(0, action.payload.dailyRewardGoal),
          dailyActionCountGoal: Math.max(0, action.payload.dailyActionCountGoal),
        },
      });
    case 'ADD_CATEGORY': {
      const category = action.payload.category.trim();
      if (!category || BASE_CATEGORIES.includes(category as never)) {
        return state;
      }
      return {
        ...state,
        customCategories: Array.from(new Set([...state.customCategories, category])),
      };
    }
    case 'REMOVE_CATEGORY':
      return {
        ...state,
        customCategories: state.customCategories.filter((item) => item !== action.payload.category),
      };
    case 'SET_THEME':
      return {
        ...state,
        settings: {
          ...state.settings,
          themeMode: action.payload.themeMode,
        },
      };
    case 'CLEAR_BADGE_QUEUE':
      return {
        ...state,
        pendingBadgeIds: state.pendingBadgeIds.slice(1),
      };
    case 'RESET_DATA': {
      const fresh = createInitialState();
      return {
        ...fresh,
        settings: {
          hasCompletedOnboarding: true,
          themeMode: state.settings.themeMode,
        },
      };
    }
    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  isHydrated: boolean;
  resolvedTheme: AppTheme;
  completeOnboarding: () => void;
  upsertAction: (input: ActionInput) => void;
  deleteAction: (actionId: string) => void;
  addLog: (input: LogInput) => void;
  updateLog: (input: ActionLog) => void;
  deleteLog: (logId: string) => void;
  setGoals: (goals: UserGoal) => void;
  addCategory: (category: string) => void;
  removeCategory: (category: string) => void;
  setThemeMode: (themeMode: 'light' | 'dark') => void;
  clearBadgeQueue: () => void;
  resetData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, createInitialState);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let active = true;

    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => {
        if (!value || !active) {
          return;
        }
        const parsed = JSON.parse(value) as Partial<AppState>;
        dispatch({ type: 'HYDRATE', payload: parsed });
      })
      .finally(() => {
        if (active) {
          setIsHydrated(true);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(sanitizeState(state))).catch(() => undefined);
  }, [state, isHydrated]);

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      isHydrated,
      resolvedTheme: state.settings.themeMode === 'dark' ? darkTheme : lightTheme,
      completeOnboarding: () => dispatch({ type: 'COMPLETE_ONBOARDING' }),
      upsertAction: (input) => dispatch({ type: 'UPSERT_ACTION', payload: input }),
      deleteAction: (actionId) => dispatch({ type: 'DELETE_ACTION', payload: { actionId } }),
      addLog: (input) => dispatch({ type: 'ADD_LOG', payload: input }),
      updateLog: (input) => dispatch({ type: 'UPDATE_LOG', payload: input }),
      deleteLog: (logId) => dispatch({ type: 'DELETE_LOG', payload: { logId } }),
      setGoals: (goals) => dispatch({ type: 'SET_GOALS', payload: goals }),
      addCategory: (category) => dispatch({ type: 'ADD_CATEGORY', payload: { category } }),
      removeCategory: (category) => dispatch({ type: 'REMOVE_CATEGORY', payload: { category } }),
      setThemeMode: (themeMode) => dispatch({ type: 'SET_THEME', payload: { themeMode } }),
      clearBadgeQueue: () => dispatch({ type: 'CLEAR_BADGE_QUEUE' }),
      resetData: () => dispatch({ type: 'RESET_DATA' }),
    }),
    [state, isHydrated]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
