import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CATEGORY_META } from '../constants/categories';
import { useAppContext } from '../context/AppContext';
import { HabitAction } from '../types/models';
import { formatCurrency } from '../utils/format';
import { Card } from './Card';

export function ActionCard({
  action,
  todayCount,
  canAdd,
  onQuickAdd,
  onDetailedAdd,
  onEdit,
}: {
  action: HabitAction;
  todayCount: number;
  canAdd: boolean;
  onQuickAdd: () => void;
  onDetailedAdd: () => void;
  onEdit: () => void;
}) {
  const { resolvedTheme } = useAppContext();
  const meta = CATEGORY_META[action.category] ?? CATEGORY_META.커스텀;

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <View style={[styles.iconBadge, { backgroundColor: meta.subtle }]}>
          <Text style={styles.icon}>{action.icon}</Text>
        </View>
        <View style={styles.titleBlock}>
          <Text style={[styles.title, { color: resolvedTheme.colors.text }]}>{action.title}</Text>
          <Text style={[styles.meta, { color: resolvedTheme.colors.mutedText }]}>
            {action.category} · 오늘 {todayCount}/{action.repeatable ? action.dailyLimit : 1}
          </Text>
        </View>
        <Pressable onPress={onEdit} style={styles.editButton}>
          <Text style={[styles.editLabel, { color: resolvedTheme.colors.mutedText }]}>편집</Text>
        </Pressable>
      </View>
      <View style={styles.footer}>
        <Text style={[styles.reward, { color: meta.accent }]}>{formatCurrency(action.reward)}</Text>
        <View style={styles.actions}>
          <Pressable
            onPress={onDetailedAdd}
            style={[
              styles.secondaryButton,
              {
                backgroundColor: resolvedTheme.colors.surfaceAlt,
              },
            ]}
          >
            <Text style={[styles.secondaryLabel, { color: resolvedTheme.colors.text }]}>
              메모 기록
            </Text>
          </Pressable>
          <Pressable
            disabled={!canAdd}
            onPress={onQuickAdd}
            style={[
              styles.primaryButton,
              {
                backgroundColor: resolvedTheme.colors.primary,
                opacity: canAdd ? 1 : 0.35,
              },
            ]}
          >
            <Text style={styles.primaryLabel}>빠른 체크</Text>
          </Pressable>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 14,
  },
  header: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 20,
  },
  titleBlock: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
  },
  meta: {
    fontSize: 13,
  },
  editButton: {
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  editLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  reward: {
    fontSize: 20,
    fontWeight: '800',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  secondaryButton: {
    minHeight: 40,
    borderRadius: 14,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  secondaryLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  primaryButton: {
    minHeight: 40,
    borderRadius: 14,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  primaryLabel: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
