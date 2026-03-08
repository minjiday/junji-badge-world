import React, { useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppScreen } from '../components/AppScreen';
import { ActionCard } from '../components/ActionCard';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { LogItem } from '../components/LogItem';
import { PrimaryButton } from '../components/PrimaryButton';
import { PRAISE_MESSAGES } from '../constants/messages';
import { useAppContext } from '../context/AppContext';
import { HabitAction } from '../types/models';
import {
  canLogAction,
  getDailyActionCount,
  getDailyReward,
  getLogCountForActionOnDate,
  getLogsForDate,
} from '../utils/stats';
import { formatCount, formatCurrency } from '../utils/format';

export function TodayScreen() {
  const navigation = useNavigation<any>();
  const { state, addLog, deleteLog, resolvedTheme } = useAppContext();
  const [message, setMessage] = useState('');
  const today = new Date();
  const todayLogs = getLogsForDate(state.logs, today);
  const todayReward = getDailyReward(state.logs, today);
  const todayCount = getDailyActionCount(state.logs, today);

  const groupedActions = useMemo(() => {
    return state.actions.reduce<Record<string, HabitAction[]>>((acc, action) => {
      acc[action.category] = acc[action.category] ?? [];
      acc[action.category].push(action);
      return acc;
    }, {});
  }, [state.actions]);

  const handleQuickAdd = (action: HabitAction) => {
    addLog({
      actionId: action.id,
      titleSnapshot: action.title,
      rewardSnapshot: action.reward,
      categorySnapshot: action.category,
    });
    setMessage(PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)]);
  };

  const confirmDelete = (logId: string) => {
    Alert.alert('기록 삭제', '이 기록을 삭제할까요?', [
      { text: '취소', style: 'cancel' },
      { text: '삭제', style: 'destructive', onPress: () => deleteLog(logId) },
    ]);
  };

  return (
    <AppScreen>
      <Card style={[styles.summaryCard, { backgroundColor: resolvedTheme.colors.primarySoft }]}>
        <Text style={[styles.summaryLabel, { color: resolvedTheme.colors.primary }]}>오늘 누적 보상금</Text>
        <Text style={[styles.summaryValue, { color: resolvedTheme.colors.text }]}>
          {formatCurrency(todayReward)}
        </Text>
        <Text style={[styles.summaryMeta, { color: resolvedTheme.colors.mutedText }]}>
          오늘 {formatCount(todayCount)} 기록했어요.
        </Text>
        {message ? (
          <Text style={[styles.message, { color: resolvedTheme.colors.primary }]}>{message}</Text>
        ) : null}
      </Card>

      <PrimaryButton label="커스텀 행동 추가" onPress={() => navigation.navigate('ActionForm')} />

      {Object.entries(groupedActions).map(([category, actions]) => (
        <View key={category} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: resolvedTheme.colors.text }]}>{category}</Text>
          {actions
            .sort((a, b) => b.reward - a.reward)
            .map((action) => {
              const count = getLogCountForActionOnDate(state.logs, action.id, today);
              return (
                <ActionCard
                  key={action.id}
                  action={action}
                  todayCount={count}
                  canAdd={canLogAction(action, state.logs, today)}
                  onQuickAdd={() => handleQuickAdd(action)}
                  onDetailedAdd={() => navigation.navigate('LogForm', { actionId: action.id })}
                  onEdit={() => navigation.navigate('ActionForm', { actionId: action.id })}
                />
              );
            })}
        </View>
      ))}

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: resolvedTheme.colors.text }]}>오늘의 기록 리스트</Text>
        {todayLogs.length > 0 ? (
          todayLogs.map((log) => (
            <LogItem
              key={log.id}
              log={log}
              onEdit={() => navigation.navigate('LogForm', { logId: log.id })}
              onDelete={() => confirmDelete(log.id)}
            />
          ))
        ) : (
          <EmptyState
            title="아직 기록된 행동이 없어요"
            description="빠른 체크 또는 메모 기록 버튼으로 오늘의 좋은 선택을 남겨보세요."
          />
        )}
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  summaryCard: {
    gap: 8,
  },
  summaryLabel: {
    fontSize: 13,
    fontWeight: '800',
  },
  summaryValue: {
    fontSize: 34,
    fontWeight: '900',
  },
  summaryMeta: {
    fontSize: 14,
  },
  message: {
    fontSize: 13,
    fontWeight: '700',
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
});
