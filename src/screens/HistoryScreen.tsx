import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppScreen } from '../components/AppScreen';
import { CalendarGrid } from '../components/CalendarGrid';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { LogItem } from '../components/LogItem';
import { useAppContext } from '../context/AppContext';
import { formatMonthLabel, getDateKey, getMonthGrid } from '../utils/date';
import { formatCurrency } from '../utils/format';
import { getDaySummary, getLogsForDate, getMonthLogs, getMonthReward, getMonthlyGoalDays } from '../utils/stats';

export function HistoryScreen() {
  const { state, resolvedTheme } = useAppContext();
  const [monthCursor, setMonthCursor] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const changeMonth = (offset: number) => {
    const next = new Date(monthCursor.getFullYear(), monthCursor.getMonth() + offset, 1);
    setMonthCursor(next);
    setSelectedDate(next);
  };

  const calendarDates = useMemo(() => getMonthGrid(monthCursor), [monthCursor]);
  const monthlyLogs = getMonthLogs(state.logs, monthCursor);
  const monthReward = getMonthReward(state.logs, monthCursor);
  const monthGoalDays = getMonthlyGoalDays(state.logs, state.goals, monthCursor);
  const selectedLogs = getLogsForDate(state.logs, selectedDate);
  const summaries = useMemo(
    () =>
      calendarDates.reduce<Record<string, { reward: number; achieved: boolean }>>((acc, date) => {
        const summary = getDaySummary(state.logs, state.goals, date);
        acc[summary.dateKey] = {
          reward: summary.reward,
          achieved: summary.achieved,
        };
        return acc;
      }, {}),
    [calendarDates, state.goals, state.logs]
  );

  return (
    <AppScreen>
      <Card>
        <View style={styles.monthHeader}>
          <Pressable onPress={() => changeMonth(-1)}>
            <Text style={[styles.monthAction, { color: resolvedTheme.colors.primary }]}>이전</Text>
          </Pressable>
          <Text style={[styles.monthTitle, { color: resolvedTheme.colors.text }]}>
            {formatMonthLabel(monthCursor)}
          </Text>
          <Pressable onPress={() => changeMonth(1)}>
            <Text style={[styles.monthAction, { color: resolvedTheme.colors.primary }]}>다음</Text>
          </Pressable>
        </View>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={[styles.statLabel, { color: resolvedTheme.colors.mutedText }]}>월 누적</Text>
            <Text style={[styles.statValue, { color: resolvedTheme.colors.text }]}>
              {formatCurrency(monthReward)}
            </Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statLabel, { color: resolvedTheme.colors.mutedText }]}>잘한 날</Text>
            <Text style={[styles.statValue, { color: resolvedTheme.colors.text }]}>{monthGoalDays}일</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statLabel, { color: resolvedTheme.colors.mutedText }]}>기록 수</Text>
            <Text style={[styles.statValue, { color: resolvedTheme.colors.text }]}>{monthlyLogs.length}회</Text>
          </View>
        </View>
        <CalendarGrid
          month={monthCursor}
          dates={calendarDates}
          selectedDateKey={getDateKey(selectedDate)}
          summaries={summaries}
          onSelect={setSelectedDate}
        />
      </Card>

      <Card>
        <Text style={[styles.detailTitle, { color: resolvedTheme.colors.text }]}>
          {getDateKey(selectedDate)} 상세 기록
        </Text>
        {selectedLogs.length > 0 ? (
          selectedLogs.map((log) => <LogItem key={log.id} log={log} />)
        ) : (
          <EmptyState
            title="선택한 날짜의 기록이 없어요"
            description="기록이 없는 날은 목표 흐름이 끊긴 날인지, 휴식일인지 돌아볼 수 있습니다."
          />
        )}
      </Card>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  monthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  monthAction: {
    fontSize: 14,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statBox: {
    flex: 1,
    gap: 4,
  },
  statLabel: {
    fontSize: 12,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
  },
  detailTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
});
