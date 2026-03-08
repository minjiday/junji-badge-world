import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAppContext } from '../context/AppContext';
import { getDateKey, isSameMonth, isToday } from '../utils/date';
import { formatCurrency } from '../utils/format';

const WEEK_LABELS = ['월', '화', '수', '목', '금', '토', '일'];

export function CalendarGrid({
  month,
  dates,
  selectedDateKey,
  summaries,
  onSelect,
}: {
  month: Date;
  dates: Date[];
  selectedDateKey: string;
  summaries: Record<string, { reward: number; achieved: boolean }>;
  onSelect: (date: Date) => void;
}) {
  const { resolvedTheme } = useAppContext();
  const weeks = Array.from({ length: Math.ceil(dates.length / 7) }, (_, index) =>
    dates.slice(index * 7, index * 7 + 7)
  );

  return (
    <View style={styles.wrapper}>
      <View style={styles.weekRow}>
        {WEEK_LABELS.map((label) => (
          <Text key={label} style={[styles.weekLabel, { color: resolvedTheme.colors.mutedText }]}>
            {label}
          </Text>
        ))}
      </View>
      <View style={styles.grid}>
        {weeks.map((week, weekIndex) => (
          <View key={`${getDateKey(week[0])}-${weekIndex}`} style={styles.weekRow}>
            {week.map((date) => {
              const dateKey = getDateKey(date);
              const summary = summaries[dateKey];
              const selected = dateKey === selectedDateKey;
              const inMonth = isSameMonth(date, month);
              const backgroundColor = summary?.achieved
                ? resolvedTheme.colors.primarySoft
                : summary?.reward
                  ? resolvedTheme.colors.surfaceAlt
                  : 'transparent';

              return (
                <Pressable
                  key={dateKey}
                  onPress={() => onSelect(date)}
                  style={[
                    styles.cell,
                    {
                      backgroundColor,
                      borderColor: selected ? resolvedTheme.colors.primary : 'transparent',
                      opacity: inMonth ? 1 : 0.45,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.day,
                      {
                        color: isToday(date)
                          ? resolvedTheme.colors.primary
                          : resolvedTheme.colors.text,
                      },
                    ]}
                  >
                    {date.getDate()}
                  </Text>
                  <Text style={[styles.reward, { color: resolvedTheme.colors.mutedText }]}>
                    {summary?.reward ? formatCurrency(summary.reward).replace('원', '') : ''}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 10,
  },
  weekRow: {
    flexDirection: 'row',
    gap: 6,
  },
  weekLabel: {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
  },
  grid: {
    gap: 6,
  },
  cell: {
    flex: 1,
    aspectRatio: 0.9,
    borderRadius: 14,
    borderWidth: 1.5,
    paddingTop: 8,
    paddingHorizontal: 4,
    alignItems: 'center',
    gap: 4,
  },
  day: {
    fontSize: 13,
    fontWeight: '700',
  },
  reward: {
    fontSize: 10,
  },
});
