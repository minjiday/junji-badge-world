import { HabitAction, ActionLog, DaySummary, UserGoal } from '../types/models';
import {
  addDays,
  getDateKey,
  getMonthEnd,
  getMonthKey,
  getMonthStart,
  getWeekEnd,
  getWeekStart,
  isSameDay,
  isSameMonth,
  startOfDay,
} from './date';

export function getLogsForDate(logs: ActionLog[], dateLike: Date | string) {
  return logs
    .filter((log) => isSameDay(log.createdAt, dateLike))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getDailyReward(logs: ActionLog[], dateLike: Date | string) {
  return getLogsForDate(logs, dateLike).reduce((sum, log) => sum + log.rewardSnapshot, 0);
}

export function getDailyActionCount(logs: ActionLog[], dateLike: Date | string) {
  return getLogsForDate(logs, dateLike).length;
}

export function getLogCountForActionOnDate(
  logs: ActionLog[],
  actionId: string,
  dateLike: Date | string
) {
  return getLogsForDate(logs, dateLike).filter((log) => log.actionId === actionId).length;
}

export function canLogAction(action: HabitAction, logs: ActionLog[], dateLike: Date | string) {
  const count = getLogCountForActionOnDate(logs, action.id, dateLike);
  const limit = action.repeatable ? Math.max(action.dailyLimit, 1) : 1;
  return count < limit;
}

export function getWeekReward(logs: ActionLog[], dateLike: Date | string) {
  const start = getWeekStart(dateLike).getTime();
  const end = getWeekEnd(dateLike).getTime();
  return logs.reduce((sum, log) => {
    const time = new Date(log.createdAt).getTime();
    return time >= start && time <= end ? sum + log.rewardSnapshot : sum;
  }, 0);
}

export function getMonthReward(logs: ActionLog[], dateLike: Date | string) {
  return logs.reduce((sum, log) => {
    return isSameMonth(log.createdAt, dateLike) ? sum + log.rewardSnapshot : sum;
  }, 0);
}

export function getMonthLogs(logs: ActionLog[], dateLike: Date | string) {
  return logs.filter((log) => isSameMonth(log.createdAt, dateLike));
}

export function getCategoryTotals(
  logs: ActionLog[],
  dateLike: Date | string
): Record<string, number> {
  return getMonthLogs(logs, dateLike).reduce<Record<string, number>>((acc, log) => {
    acc[log.categorySnapshot] = (acc[log.categorySnapshot] ?? 0) + log.rewardSnapshot;
    return acc;
  }, {});
}

export function getRecommendedActions(
  actions: HabitAction[],
  logs: ActionLog[],
  dateLike: Date | string,
  limit = 4
) {
  return actions
    .filter((action) => canLogAction(action, logs, dateLike))
    .sort((a, b) => b.reward - a.reward)
    .slice(0, limit);
}

export function getFrequentActions(actions: HabitAction[], logs: ActionLog[], limit = 4) {
  const counts = logs.reduce<Record<string, number>>((acc, log) => {
    acc[log.actionId] = (acc[log.actionId] ?? 0) + 1;
    return acc;
  }, {});

  return [...actions]
    .sort((a, b) => {
      const diff = (counts[b.id] ?? 0) - (counts[a.id] ?? 0);
      if (diff !== 0) {
        return diff;
      }
      return b.reward - a.reward;
    })
    .slice(0, limit);
}

export function didReachGoal(goals: UserGoal, reward: number, count: number) {
  const rewardMet = goals.dailyRewardGoal > 0 && reward >= goals.dailyRewardGoal;
  const countMet = goals.dailyActionCountGoal > 0 && count >= goals.dailyActionCountGoal;
  return rewardMet || countMet;
}

export function getDaySummary(logs: ActionLog[], goals: UserGoal, dateLike: Date | string): DaySummary {
  const dateKey = getDateKey(dateLike);
  const reward = getDailyReward(logs, dateLike);
  const count = getDailyActionCount(logs, dateLike);
  return {
    dateKey,
    reward,
    count,
    achieved: didReachGoal(goals, reward, count),
  };
}

function getDailySummaryMap(logs: ActionLog[], goals: UserGoal) {
  const grouped = logs.reduce<Record<string, ActionLog[]>>((acc, log) => {
    const dateKey = getDateKey(log.createdAt);
    acc[dateKey] = acc[dateKey] ?? [];
    acc[dateKey].push(log);
    return acc;
  }, {});

  return Object.keys(grouped)
    .sort()
    .map((dateKey) => {
      const reward = grouped[dateKey].reduce((sum, log) => sum + log.rewardSnapshot, 0);
      const count = grouped[dateKey].length;
      return { dateKey, reward, count, achieved: didReachGoal(goals, reward, count) };
    });
}

export function getCurrentStreak(logs: ActionLog[], goals: UserGoal, fromDate = new Date()) {
  const summaries = new Map(
    getDailySummaryMap(logs, goals).map((summary) => [summary.dateKey, summary])
  );
  let streak = 0;
  let cursor = startOfDay(fromDate);

  while (true) {
    const summary = summaries.get(getDateKey(cursor));
    if (!summary?.achieved) {
      break;
    }
    streak += 1;
    cursor = addDays(cursor, -1);
  }

  return streak;
}

export function getBestStreak(logs: ActionLog[], goals: UserGoal) {
  if (logs.length === 0) {
    return 0;
  }

  const summaries = new Map(
    getDailySummaryMap(logs, goals).map((summary) => [summary.dateKey, summary])
  );
  const firstDate = startOfDay(
    logs.reduce((min, log) => {
      return new Date(log.createdAt).getTime() < new Date(min).getTime() ? log.createdAt : min;
    }, logs[0].createdAt)
  );
  const today = startOfDay(new Date());
  let cursor = firstDate;
  let streak = 0;
  let best = 0;

  while (cursor.getTime() <= today.getTime()) {
    const summary = summaries.get(getDateKey(cursor));
    if (summary?.achieved) {
      streak += 1;
      best = Math.max(best, streak);
    } else {
      streak = 0;
    }
    cursor = addDays(cursor, 1);
  }

  return best;
}

export function getMonthDailyTotals(logs: ActionLog[], dateLike: Date | string) {
  const monthStart = getMonthStart(dateLike);
  const monthEnd = getMonthEnd(dateLike);
  const totals = new Map<number, number>();

  logs.forEach((log) => {
    const date = new Date(log.createdAt);
    if (date.getTime() >= monthStart.getTime() && date.getTime() <= monthEnd.getTime()) {
      totals.set(date.getDate(), (totals.get(date.getDate()) ?? 0) + log.rewardSnapshot);
    }
  });

  return Array.from({ length: monthEnd.getDate() }, (_, index) => ({
    label: `${index + 1}`,
    value: totals.get(index + 1) ?? 0,
  }));
}

export function getBestMonthlyReward(logs: ActionLog[]) {
  const totals = logs.reduce<Record<string, number>>((acc, log) => {
    const key = getMonthKey(log.createdAt);
    acc[key] = (acc[key] ?? 0) + log.rewardSnapshot;
    return acc;
  }, {});

  return Object.values(totals).reduce((max, value) => Math.max(max, value), 0);
}

export function getActionCounts(logs: ActionLog[]) {
  return logs.reduce<Record<string, number>>((acc, log) => {
    acc[log.actionId] = (acc[log.actionId] ?? 0) + 1;
    return acc;
  }, {});
}

export function getCategoryCounts(logs: ActionLog[]) {
  return logs.reduce<Record<string, number>>((acc, log) => {
    acc[log.categorySnapshot] = (acc[log.categorySnapshot] ?? 0) + 1;
    return acc;
  }, {});
}

export function getMonthlyReport(logs: ActionLog[], goals: UserGoal, dateLike: Date | string) {
  const monthlyLogs = getMonthLogs(logs, dateLike);
  const totalReward = monthlyLogs.reduce((sum, log) => sum + log.rewardSnapshot, 0);
  const totalLogs = monthlyLogs.length;

  const actionRanking = Object.entries(
    monthlyLogs.reduce<Record<string, { count: number; reward: number }>>((acc, log) => {
      const key = log.titleSnapshot;
      acc[key] = acc[key] ?? { count: 0, reward: 0 };
      acc[key].count += 1;
      acc[key].reward += log.rewardSnapshot;
      return acc;
    }, {})
  )
    .map(([title, value]) => ({ title, count: value.count, reward: value.reward }))
    .sort((a, b) => b.count - a.count || b.reward - a.reward);

  const savingRanking = actionRanking.filter((item) =>
    monthlyLogs.some(
      (log) => log.titleSnapshot === item.title && log.categorySnapshot === '절약'
    )
  );

  const categoryDays = monthlyLogs.reduce<Record<string, Set<string>>>((acc, log) => {
    const key = log.categorySnapshot;
    acc[key] = acc[key] ?? new Set<string>();
    acc[key].add(getDateKey(log.createdAt));
    return acc;
  }, {});

  const consistentCategory =
    Object.entries(categoryDays)
      .map(([category, days]) => ({ category, days: days.size }))
      .sort((a, b) => b.days - a.days)[0]?.category ?? '아직 없음';

  return {
    totalReward,
    totalLogs,
    topActions: actionRanking.slice(0, 3),
    mostSavingAction: savingRanking[0]?.title ?? '아직 없음',
    consistentCategory,
    bestStreak: getBestStreak(logs, goals),
  };
}

export function getMonthlyGoalDays(logs: ActionLog[], goals: UserGoal, dateLike: Date | string) {
  const monthlyLogs = getMonthLogs(logs, dateLike);
  const dayKeys = Array.from(new Set(monthlyLogs.map((log) => getDateKey(log.createdAt))));
  return dayKeys.filter((dayKey) => getDaySummary(logs, goals, dayKey).achieved).length;
}
