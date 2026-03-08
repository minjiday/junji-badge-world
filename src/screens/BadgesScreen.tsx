import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppScreen } from '../components/AppScreen';
import { BadgeCard } from '../components/BadgeCard';
import { Card } from '../components/Card';
import { useAppContext } from '../context/AppContext';

export function BadgesScreen() {
  const { state, resolvedTheme } = useAppContext();
  const unlocked = state.badges.filter((badge) => badge.unlockedAt);
  const locked = state.badges.filter((badge) => !badge.unlockedAt);

  return (
    <AppScreen>
      <Card style={[styles.hero, { backgroundColor: resolvedTheme.colors.primarySoft }]}>
        <Text style={[styles.heroLabel, { color: resolvedTheme.colors.primary }]}>업적 시스템</Text>
        <Text style={[styles.heroValue, { color: resolvedTheme.colors.text }]}>
          {unlocked.length}/{state.badges.length}
        </Text>
        <Text style={[styles.heroText, { color: resolvedTheme.colors.mutedText }]}>
          잠긴 배지도 조건을 확인하면서 다음 목표를 정할 수 있습니다.
        </Text>
      </Card>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: resolvedTheme.colors.text }]}>획득한 배지</Text>
        {unlocked.length > 0 ? (
          unlocked.map((badge) => <BadgeCard key={badge.id} badge={badge} />)
        ) : (
          <Card>
            <Text style={[styles.emptyText, { color: resolvedTheme.colors.mutedText }]}>
              아직 획득한 배지가 없어요. 첫 기록부터 시작해보세요.
            </Text>
          </Card>
        )}
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: resolvedTheme.colors.text }]}>잠긴 배지</Text>
        {locked.map((badge) => (
          <BadgeCard key={badge.id} badge={badge} />
        ))}
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: 8,
  },
  heroLabel: {
    fontSize: 13,
    fontWeight: '800',
  },
  heroValue: {
    fontSize: 34,
    fontWeight: '900',
  },
  heroText: {
    fontSize: 14,
    lineHeight: 21,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 21,
  },
});
