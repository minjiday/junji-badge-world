import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppContext } from '../context/AppContext';
import { Badge } from '../types/models';
import { formatDate } from '../utils/date';
import { Card } from './Card';

export function BadgeCard({ badge }: { badge: Badge }) {
  const { resolvedTheme } = useAppContext();
  const unlocked = Boolean(badge.unlockedAt);

  return (
    <Card
      style={[
        styles.card,
        {
          opacity: unlocked ? 1 : 0.72,
          backgroundColor: unlocked ? resolvedTheme.colors.surface : resolvedTheme.colors.surfaceAlt,
        },
      ]}
    >
      <Text style={styles.icon}>{badge.icon}</Text>
      <View style={styles.content}>
        <Text style={[styles.title, { color: resolvedTheme.colors.text }]}>{badge.title}</Text>
        <Text style={[styles.description, { color: resolvedTheme.colors.mutedText }]}>
          {badge.description}
        </Text>
        <Text
          style={[
            styles.status,
            { color: unlocked ? resolvedTheme.colors.primary : resolvedTheme.colors.mutedText },
          ]}
        >
          {unlocked ? `획득 · ${formatDate(badge.unlockedAt as string)}` : '잠김'}
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  icon: {
    fontSize: 32,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: '800',
  },
  description: {
    fontSize: 13,
    lineHeight: 19,
  },
  status: {
    fontSize: 12,
    fontWeight: '700',
  },
});
