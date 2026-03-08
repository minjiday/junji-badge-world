import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useAppContext } from '../context/AppContext';
import { Card } from './Card';

export function BadgeUnlockModal() {
  const { state, clearBadgeQueue, resolvedTheme } = useAppContext();
  const badgeId = state.pendingBadgeIds[0];
  const badge = state.badges.find((item) => item.id === badgeId);

  if (!badge) {
    return null;
  }

  return (
    <Modal visible transparent animationType="fade">
      <View style={[styles.backdrop, { backgroundColor: resolvedTheme.colors.overlay }]}>
        <Card style={styles.card}>
          <Text style={styles.icon}>{badge.icon}</Text>
          <Text style={[styles.title, { color: resolvedTheme.colors.text }]}>새 배지를 획득했어요</Text>
          <Text style={[styles.badgeTitle, { color: resolvedTheme.colors.text }]}>{badge.title}</Text>
          <Text style={[styles.description, { color: resolvedTheme.colors.mutedText }]}>
            {badge.description}
          </Text>
          <Pressable
            onPress={clearBadgeQueue}
            style={[
              styles.button,
              { backgroundColor: resolvedTheme.colors.primary },
            ]}
          >
            <Text style={styles.buttonLabel}>계속하기</Text>
          </Pressable>
        </Card>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
    paddingVertical: 28,
  },
  icon: {
    fontSize: 42,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
  },
  badgeTitle: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
  },
  button: {
    minHeight: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    alignSelf: 'stretch',
    marginTop: 8,
  },
  buttonLabel: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
