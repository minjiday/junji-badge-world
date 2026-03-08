import { BADGE_TEMPLATES } from '../constants/badges';
import { Badge, ActionLog, UserGoal } from '../types/models';
import { getActionCounts, getBestMonthlyReward, getBestStreak, getCategoryCounts } from './stats';

export function createInitialBadges() {
  return BADGE_TEMPLATES.map((badge) => ({ ...badge }));
}

export function mergeBadgeTemplates(existing: Badge[]) {
  return BADGE_TEMPLATES.map((template) => {
    const stored = existing.find((badge) => badge.id === template.id);
    return stored ? { ...template, unlockedAt: stored.unlockedAt } : { ...template };
  });
}

export function syncBadges(badges: Badge[], logs: ActionLog[], goals: UserGoal) {
  const actionCounts = getActionCounts(logs);
  const categoryCounts = getCategoryCounts(logs);
  const bestMonthlyReward = getBestMonthlyReward(logs);
  const bestStreak = getBestStreak(logs, goals);
  const totalLogs = logs.length;
  const now = new Date().toISOString();
  const newUnlockIds: string[] = [];

  const nextBadges = badges.map((badge) => {
    if (badge.unlockedAt) {
      return badge;
    }

    let shouldUnlock = false;
    switch (badge.conditionType) {
      case 'totalLogs':
        shouldUnlock = totalLogs >= badge.conditionValue;
        break;
      case 'streak':
        shouldUnlock = bestStreak >= badge.conditionValue;
        break;
      case 'monthlyReward':
        shouldUnlock = bestMonthlyReward >= badge.conditionValue;
        break;
      case 'categoryCount':
        shouldUnlock = (categoryCounts[badge.targetCategory ?? ''] ?? 0) >= badge.conditionValue;
        break;
      case 'actionCount':
        shouldUnlock = (actionCounts[badge.targetActionId ?? ''] ?? 0) >= badge.conditionValue;
        break;
    }

    if (!shouldUnlock) {
      return badge;
    }

    newUnlockIds.push(badge.id);
    return {
      ...badge,
      unlockedAt: now,
    };
  });

  return { badges: nextBadges, newUnlockIds };
}
