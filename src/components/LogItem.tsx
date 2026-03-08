import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAppContext } from '../context/AppContext';
import { ActionLog } from '../types/models';
import { formatDateTime } from '../utils/date';
import { formatCurrency } from '../utils/format';
import { Card } from './Card';

export function LogItem({
  log,
  onEdit,
  onDelete,
}: {
  log: ActionLog;
  onEdit?: () => void;
  onDelete?: () => void;
}) {
  const { resolvedTheme } = useAppContext();

  return (
    <Card style={styles.card}>
      <View style={styles.row}>
        <View style={styles.content}>
          <Text style={[styles.title, { color: resolvedTheme.colors.text }]}>
            {log.titleSnapshot}
          </Text>
          <Text style={[styles.meta, { color: resolvedTheme.colors.mutedText }]}>
            {log.categorySnapshot} · {formatDateTime(log.createdAt)}
          </Text>
          {log.memo ? (
            <Text style={[styles.memo, { color: resolvedTheme.colors.text }]}>{log.memo}</Text>
          ) : null}
        </View>
        <Text style={[styles.reward, { color: resolvedTheme.colors.primary }]}>
          +{formatCurrency(log.rewardSnapshot)}
        </Text>
      </View>
      {onEdit || onDelete ? (
        <View style={styles.actions}>
          {onEdit ? (
            <Pressable onPress={onEdit}>
              <Text style={[styles.actionLabel, { color: resolvedTheme.colors.text }]}>수정</Text>
            </Pressable>
          ) : null}
          {onDelete ? (
            <Pressable onPress={onDelete}>
              <Text style={[styles.actionLabel, { color: resolvedTheme.colors.danger }]}>삭제</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  content: {
    flex: 1,
    gap: 6,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
  },
  meta: {
    fontSize: 12,
  },
  memo: {
    fontSize: 14,
    lineHeight: 20,
  },
  reward: {
    fontSize: 15,
    fontWeight: '800',
  },
  actions: {
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'flex-end',
  },
  actionLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
});
