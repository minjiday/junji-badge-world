import React, { useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppScreen } from '../components/AppScreen';
import { AnimatedAmount } from '../components/AnimatedAmount';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { PrimaryButton } from '../components/PrimaryButton';
import { ProgressBar } from '../components/ProgressBar';
import { CATEGORY_META } from '../constants/categories';
import { PRAISE_MESSAGES } from '../constants/messages';
import { useAppContext } from '../context/AppContext';
import { HabitAction } from '../types/models';
import {
  canLogAction,
  didReachGoal,
  getCurrentStreak,
  getDailyActionCount,
  getDailyReward,
  getFrequentActions,
  getLogsForDate,
  getMonthReward,
  getRecommendedActions,
  getWeekReward,
} from '../utils/stats';
import { formatCount, formatCurrency } from '../utils/format';

export function HomeScreen() {
  const navigation = useNavigation<any>();
  const { state, addLog, resolvedTheme } = useAppContext();
  const [praise, setPraise] = useState('');
  const today = new Date();
  const todayReward = getDailyReward(state.logs, today);
  const todayCount = getDailyActionCount(state.logs, today);
  const todayLogs = getLogsForDate(state.logs, today);
  const weekReward = getWeekReward(state.logs, today);
  const monthReward = getMonthReward(state.logs, today);
  const streak = getCurrentStreak(state.logs, state.goals, today);
  const goalAchieved = didReachGoal(state.goals, todayReward, todayCount);

  const frequentActions = useMemo(() => {
    const ranked = getFrequentActions(state.actions, state.logs, 3);
    return ranked.length > 0 ? ranked : state.actions.slice(0, 3);
  }, [state.actions, state.logs]);

  const recommendedActions = useMemo(
    () => getRecommendedActions(state.actions, state.logs, today, 4),
    [state.actions, state.logs]
  );

  const handleQuickAdd = (action: HabitAction) => {
    if (!canLogAction(action, state.logs, today)) {
      Alert.alert('오늘 한도 도달', '이 행동은 오늘 기록 가능한 횟수를 모두 채웠습니다.');
      return;
    }

    addLog({
      actionId: action.id,
      titleSnapshot: action.title,
      rewardSnapshot: action.reward,
      categorySnapshot: action.category,
    });

    setPraise(PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)]);
  };

  return (
    <AppScreen>
      <Card style={[styles.hero, { backgroundColor: resolvedTheme.colors.primarySoft }]}>
        <Text style={[styles.eyebrow, { color: resolvedTheme.colors.primary }]}>오늘의 성취</Text>
        <AnimatedAmount value={todayReward} style={[styles.todayAmount, { color: resolvedTheme.colors.text }]} />
        <Text style={[styles.heroText, { color: resolvedTheme.colors.mutedText }]}>
          오늘 {formatCount(todayCount)} 기록했고, 연속 달성 {streak}일 흐름을 이어가고 있어요.
        </Text>
        {goalAchieved ? (
          <View style={[styles.celebration, { backgroundColor: resolvedTheme.colors.surface }]}>
            <Text style={[styles.celebrationTitle, { color: resolvedTheme.colors.text }]}>
              오늘 목표 달성 완료
            </Text>
            <Text style={[styles.celebrationBody, { color: resolvedTheme.colors.mutedText }]}>
              나는 오늘도 미래를 위해 잘 살았다는 기록이 남았습니다.
            </Text>
          </View>
        ) : null}
      </Card>

      <Card>
        <Text style={[styles.sectionTitle, { color: resolvedTheme.colors.text }]}>오늘의 목표</Text>
        <ProgressBar
          label="보상금 목표"
          value={todayReward}
          target={state.goals.dailyRewardGoal}
          helper={`${formatCurrency(todayReward)} / ${formatCurrency(state.goals.dailyRewardGoal)}`}
        />
        <ProgressBar
          label="행동 개수 목표"
          value={todayCount}
          target={state.goals.dailyActionCountGoal}
          helper={`${todayCount}/${state.goals.dailyActionCountGoal}개`}
        />
        <PrimaryButton label="오늘 기록하기" onPress={() => navigation.navigate('오늘')} />
      </Card>

      <View style={styles.metricsRow}>
        <Card style={styles.metricCard}>
          <Text style={[styles.metricLabel, { color: resolvedTheme.colors.mutedText }]}>이번 주</Text>
          <Text style={[styles.metricValue, { color: resolvedTheme.colors.text }]}>
            {formatCurrency(weekReward)}
          </Text>
        </Card>
        <Card style={styles.metricCard}>
          <Text style={[styles.metricLabel, { color: resolvedTheme.colors.mutedText }]}>이번 달</Text>
          <Text style={[styles.metricValue, { color: resolvedTheme.colors.text }]}>
            {formatCurrency(monthReward)}
          </Text>
        </Card>
      </View>

      <Card>
        <Text style={[styles.sectionTitle, { color: resolvedTheme.colors.text }]}>오늘 남은 추천 행동</Text>
        <Text style={[styles.sectionHint, { color: resolvedTheme.colors.mutedText }]}>
          아직 체크하지 않은 행동부터 보여줍니다.
        </Text>
        {recommendedActions.length > 0 ? (
          recommendedActions.map((action) => {
            const meta = CATEGORY_META[action.category] ?? CATEGORY_META.커스텀;
            return (
              <View key={action.id} style={styles.recommendedRow}>
                <View style={[styles.recommendedIcon, { backgroundColor: meta.subtle }]}>
                  <Text style={styles.recommendedEmoji}>{action.icon}</Text>
                </View>
                <View style={styles.recommendedContent}>
                  <Text style={[styles.recommendedTitle, { color: resolvedTheme.colors.text }]}>
                    {action.title}
                  </Text>
                  <Text style={[styles.recommendedMeta, { color: meta.accent }]}>
                    +{formatCurrency(action.reward)}
                  </Text>
                </View>
              </View>
            );
          })
        ) : (
          <EmptyState
            title="오늘 가능한 행동을 거의 채웠어요"
            description="남은 시간은 편하게 쉬거나 오늘 기록을 다시 돌아보면 됩니다."
          />
        )}
      </Card>

      <Card>
        <Text style={[styles.sectionTitle, { color: resolvedTheme.colors.text }]}>빠른 추가</Text>
        <Text style={[styles.sectionHint, { color: resolvedTheme.colors.mutedText }]}>
          최근 자주 하는 행동을 한 번 탭으로 기록합니다.
        </Text>
        <View style={styles.quickWrap}>
          {frequentActions.map((action) => (
            <Pressable
              key={action.id}
              onPress={() => handleQuickAdd(action)}
              style={[
                styles.quickButton,
                {
                  backgroundColor: resolvedTheme.colors.surfaceAlt,
                  borderColor: resolvedTheme.colors.border,
                },
              ]}
            >
              <Text style={styles.quickEmoji}>{action.icon}</Text>
              <Text style={[styles.quickText, { color: resolvedTheme.colors.text }]}>{action.title}</Text>
            </Pressable>
          ))}
        </View>
        {praise ? (
          <Text style={[styles.praise, { color: resolvedTheme.colors.primary }]}>{praise}</Text>
        ) : null}
      </Card>

      <Card>
        <Text style={[styles.sectionTitle, { color: resolvedTheme.colors.text }]}>오늘의 기록 요약</Text>
        {todayLogs.length > 0 ? (
          todayLogs.slice(0, 3).map((log) => (
            <View key={log.id} style={styles.summaryRow}>
              <Text style={[styles.summaryTitle, { color: resolvedTheme.colors.text }]}>
                {log.titleSnapshot}
              </Text>
              <Text style={[styles.summaryReward, { color: resolvedTheme.colors.primary }]}>
                +{formatCurrency(log.rewardSnapshot)}
              </Text>
            </View>
          ))
        ) : (
          <EmptyState
            title="오늘의 첫 기록이 아직 없어요"
            description="작은 선택 하나만 시작해도 홈 화면이 바로 채워집니다."
          />
        )}
      </Card>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: 12,
  },
  eyebrow: {
    fontSize: 13,
    fontWeight: '800',
  },
  todayAmount: {
    fontSize: 38,
    fontWeight: '900',
  },
  heroText: {
    fontSize: 15,
    lineHeight: 22,
  },
  celebration: {
    borderRadius: 18,
    padding: 14,
    gap: 4,
  },
  celebrationTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  celebrationBody: {
    fontSize: 13,
    lineHeight: 19,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  sectionHint: {
    fontSize: 13,
    lineHeight: 19,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  metricCard: {
    flex: 1,
  },
  metricLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  metricValue: {
    fontSize: 24,
    fontWeight: '900',
  },
  recommendedRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  recommendedIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recommendedEmoji: {
    fontSize: 18,
  },
  recommendedContent: {
    flex: 1,
    gap: 2,
  },
  recommendedTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  recommendedMeta: {
    fontSize: 13,
    fontWeight: '700',
  },
  quickWrap: {
    gap: 10,
  },
  quickButton: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  quickEmoji: {
    fontSize: 18,
  },
  quickText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
  },
  praise: {
    fontSize: 13,
    fontWeight: '700',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  summaryTitle: {
    flex: 1,
    fontSize: 14,
  },
  summaryReward: {
    fontSize: 14,
    fontWeight: '800',
  },
});
