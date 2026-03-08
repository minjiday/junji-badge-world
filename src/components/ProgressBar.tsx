import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppContext } from '../context/AppContext';

export function ProgressBar({
  label,
  value,
  target,
  helper,
}: {
  label: string;
  value: number;
  target: number;
  helper: string;
}) {
  const { resolvedTheme } = useAppContext();
  const progress = target > 0 ? Math.min(value / target, 1) : 0;

  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <Text style={[styles.label, { color: resolvedTheme.colors.text }]}>{label}</Text>
        <Text style={[styles.helper, { color: resolvedTheme.colors.mutedText }]}>{helper}</Text>
      </View>
      <View
        style={[
          styles.track,
          { backgroundColor: resolvedTheme.mode === 'dark' ? '#2C312D' : '#E7E1D8' },
        ]}
      >
        <View
          style={[
            styles.fill,
            {
              width: `${progress * 100}%`,
              backgroundColor: resolvedTheme.colors.primary,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  helper: {
    fontSize: 13,
  },
  track: {
    height: 10,
    borderRadius: 999,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 999,
  },
});
