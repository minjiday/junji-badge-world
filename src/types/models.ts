export type ActionCategory = '절약' | '공부' | '운동' | '독서' | '생활습관' | string;

export interface HabitAction {
  id: string;
  title: string;
  category: ActionCategory;
  reward: number;
  repeatable: boolean;
  dailyLimit: number;
  icon: string;
  isDefault: boolean;
}

export interface ActionLog {
  id: string;
  actionId: string;
  titleSnapshot: string;
  rewardSnapshot: number;
  categorySnapshot: ActionCategory;
  memo?: string;
  createdAt: string;
}

export type BadgeConditionType =
  | 'totalLogs'
  | 'streak'
  | 'monthlyReward'
  | 'categoryCount'
  | 'actionCount';

export interface Badge {
  id: string;
  title: string;
  description: string;
  conditionType: BadgeConditionType;
  conditionValue: number;
  unlockedAt?: string;
  targetCategory?: ActionCategory;
  targetActionId?: string;
  icon: string;
}

export interface UserGoal {
  dailyRewardGoal: number;
  dailyActionCountGoal: number;
}

export interface AppSettings {
  hasCompletedOnboarding: boolean;
  themeMode: 'light' | 'dark';
}

export interface AppState {
  settings: AppSettings;
  goals: UserGoal;
  actions: HabitAction[];
  logs: ActionLog[];
  badges: Badge[];
  customCategories: string[];
  pendingBadgeIds: string[];
}

export interface DaySummary {
  dateKey: string;
  reward: number;
  count: number;
  achieved: boolean;
}
