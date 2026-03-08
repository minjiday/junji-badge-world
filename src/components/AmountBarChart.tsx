import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { useAppContext } from '../context/AppContext';
import { formatCurrency } from '../utils/format';

export function AmountBarChart({
  data,
  title,
}: {
  data: { label: string; value: number }[];
  title: string;
}) {
  const { resolvedTheme } = useAppContext();
  const chartWidth = 300;
  const chartHeight = 130;
  const gap = 6;
  const barWidth = Math.max(8, Math.floor((chartWidth - gap * (data.length - 1)) / data.length));
  const maxValue = Math.max(...data.map((item) => item.value), 1);

  return (
    <View style={styles.wrapper}>
      <Text style={[styles.title, { color: resolvedTheme.colors.text }]}>{title}</Text>
      <Svg width="100%" height={chartHeight + 26} viewBox={`0 0 ${chartWidth} ${chartHeight + 26}`}>
        {data.map((item, index) => {
          const height = item.value === 0 ? 6 : (item.value / maxValue) * chartHeight;
          const x = index * (barWidth + gap);
          const y = chartHeight - height;
          return (
            <Rect
              key={`${item.label}-${index}`}
              x={x}
              y={y}
              width={barWidth}
              height={height}
              rx={4}
              fill={resolvedTheme.colors.chart[index % resolvedTheme.colors.chart.length]}
            />
          );
        })}
      </Svg>
      <View style={styles.labels}>
        {data.map((item) => (
          <View key={item.label} style={styles.labelItem}>
            <Text style={[styles.label, { color: resolvedTheme.colors.mutedText }]}>{item.label}</Text>
            <Text style={[styles.value, { color: resolvedTheme.colors.text }]}>
              {formatCurrency(item.value)}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  labels: {
    gap: 6,
  },
  labelItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  label: {
    fontSize: 12,
  },
  value: {
    fontSize: 12,
    fontWeight: '600',
  },
});
