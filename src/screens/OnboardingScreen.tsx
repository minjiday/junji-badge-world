import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppScreen } from '../components/AppScreen';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { useAppContext } from '../context/AppContext';

export function OnboardingScreen() {
  const { completeOnboarding, resolvedTheme } = useAppContext();

  return (
    <AppScreen>
      <View style={styles.hero}>
        <Text style={[styles.eyebrow, { color: resolvedTheme.colors.primary }]}>
          개인용 성장 트래커
        </Text>
        <Text style={[styles.title, { color: resolvedTheme.colors.text }]}>
          준지 인생 트래킹 뱃지월드
        </Text>
        <Text style={[styles.subtitle, { color: resolvedTheme.colors.mutedText }]}>
          오늘의 절약, 공부, 운동, 독서를 성취 보상금으로 쌓아 두는 감성적인 생산성 앱입니다.
        </Text>
      </View>

      <Card style={[styles.highlightCard, { backgroundColor: resolvedTheme.colors.primarySoft }]}>
        <Text style={styles.highlightLabel}>오늘 잘 살았다는 감각을 남겨두세요</Text>
        <Text style={[styles.highlightBody, { color: resolvedTheme.colors.text }]}>
          실제 송금이 아니라, 미래를 위한 선택에 스스로 보상하는 방식입니다. 하루, 주간, 월간 흐름과
          streak, 배지까지 한 번에 추적할 수 있어요.
        </Text>
      </Card>

      <View style={styles.grid}>
        {[
          ['💸', '절약 칭찬', '집밥, 충동구매 참기 같은 선택을 돈처럼 보여줍니다.'],
          ['📘', '미래 행동 보상', '공부와 독서, 운동을 보상금과 기록으로 남깁니다.'],
          ['🏆', '게임형 동기부여', 'streak와 배지, 월간 리포트가 꾸준함을 계속 밀어줍니다.'],
        ].map(([icon, title, body]) => (
          <Card key={title} style={styles.featureCard}>
            <Text style={styles.featureIcon}>{icon}</Text>
            <Text style={[styles.featureTitle, { color: resolvedTheme.colors.text }]}>{title}</Text>
            <Text style={[styles.featureBody, { color: resolvedTheme.colors.mutedText }]}>{body}</Text>
          </Card>
        ))}
      </View>

      <Card>
        <Text style={[styles.sampleTitle, { color: resolvedTheme.colors.text }]}>예시 보상 흐름</Text>
        <Text style={[styles.sampleLine, { color: resolvedTheme.colors.mutedText }]}>
          출근 전 러닝 +100원
        </Text>
        <Text style={[styles.sampleLine, { color: resolvedTheme.colors.mutedText }]}>
          AWS 자격증 문제 1세트 +100원
        </Text>
        <Text style={[styles.sampleLine, { color: resolvedTheme.colors.mutedText }]}>
          집에서 직접 식사 +300원
        </Text>
      </Card>

      <PrimaryButton label="시작하기" onPress={completeOnboarding} />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: 10,
    paddingTop: 24,
  },
  eyebrow: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 34,
    fontWeight: '900',
    lineHeight: 42,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
  },
  highlightCard: {
    gap: 10,
  },
  highlightLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1D7C57',
  },
  highlightBody: {
    fontSize: 16,
    lineHeight: 24,
  },
  grid: {
    gap: 12,
  },
  featureCard: {
    gap: 8,
  },
  featureIcon: {
    fontSize: 24,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  featureBody: {
    fontSize: 14,
    lineHeight: 21,
  },
  sampleTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  sampleLine: {
    fontSize: 14,
    lineHeight: 21,
  },
});
