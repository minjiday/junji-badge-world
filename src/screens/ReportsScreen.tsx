import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppScreen } from '../components/AppScreen';
import { AmountBarChart } from '../components/AmountBarChart';
import { AnimatedAmount } from '../components/AnimatedAmount';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { useAppContext } from '../context/AppContext';
import { formatMonthLabel } from '../utils/date';
import { formatCurrency } from '../utils/format';
import { getCategoryTotals, getMonthReward, getMonthlyReport } from '../utils/stats';

export function ReportsScreen() {
  const { state, resolvedTheme } = useAppContext();
  const now = new Date();
  const monthReward = getMonthReward(state.logs, now);
  const categoryTotals = getCategoryTotals(state.logs, now);
  const categoryData = useMemo(
    () =>
      Object.entries(categoryTotals)
        .map(([label, value]) => ({ label, value }))
        .sort((a, b) => b.value - a.value),
    [categoryTotals]
  );
  const report = getMonthlyReport(state.logs, state.goals, now);

  return (
    <AppScreen>
      <Card style={[styles.hero, { backgroundColor: resolvedTheme.colors.primarySoft }]}>
        <Text style={[styles.heroLabel, { color: resolvedTheme.colors.primary }]}>
          한 달간 모아온 돈
        </Text>
        <AnimatedAmount value={monthReward} style={[styles.heroValue, { color: resolvedTheme.colors.text }]} />
        <Text style={[styles.heroText, { color: resolvedTheme.colors.mutedText }]}>
          {formatMonthLabel(now)} 동안 스스로에게 쌓아준 성취 보상금입니다.
        </Text>
      </Card>

      <Card>
        <Text style={[styles.sectionTitle, { color: resolvedTheme.colors.text }]}>카테고리별 합계</Text>
        {categoryData.length > 0 ? (
          <AmountBarChart data={categoryData} title="이번 달 카테고리 보상 흐름" />
        ) : (
          <EmptyState
            title="이번 달 기록이 아직 없어요"
            description="오늘부터 기록을 쌓으면 월간 리포트가 채워집니다."
          />
        )}
      </Card>

      <Card>
        <Text style={[styles.sectionTitle, { color: resolvedTheme.colors.text }]}>월간 리포트</Text>
        <View style={styles.reportGrid}>
          <View style={styles.reportCard}>
            <Text style={[styles.reportLabel, { color: resolvedTheme.colors.mutedText }]}>이번 달 총 보상금</Text>
            <Text style={[styles.reportValue, { color: resolvedTheme.colors.text }]}>
              {formatCurrency(report.totalReward)}
            </Text>
          </View>
          <View style={styles.reportCard}>
            <Text style={[styles.reportLabel, { color: resolvedTheme.colors.mutedText }]}>최고 streak</Text>
            <Text style={[styles.reportValue, { color: resolvedTheme.colors.text }]}>
              {report.bestStreak}일
            </Text>
          </View>
          <View style={styles.reportCard}>
            <Text style={[styles.reportLabel, { color: resolvedTheme.colors.mutedText }]}>총 기록 횟수</Text>
            <Text style={[styles.reportValue, { color: resolvedTheme.colors.text }]}>
              {report.totalLogs}회
            </Text>
          </View>
          <View style={styles.reportCard}>
            <Text style={[styles.reportLabel, { color: resolvedTheme.colors.mutedText }]}>가장 꾸준한 카테고리</Text>
            <Text style={[styles.reportValue, { color: resolvedTheme.colors.text }]}>
              {report.consistentCategory}
            </Text>
          </View>
        </View>
      </Card>

      <Card>
        <Text style={[styles.sectionTitle, { color: resolvedTheme.colors.text }]}>가장 많이 한 행동 TOP 3</Text>
        {report.topActions.length > 0 ? (
          report.topActions.map((action, index) => (
            <View key={action.title} style={styles.rankRow}>
              <Text style={[styles.rankIndex, { color: resolvedTheme.colors.primary }]}>{index + 1}</Text>
              <View style={styles.rankContent}>
                <Text style={[styles.rankTitle, { color: resolvedTheme.colors.text }]}>{action.title}</Text>
                <Text style={[styles.rankMeta, { color: resolvedTheme.colors.mutedText }]}>
                  {action.count}회 · {formatCurrency(action.reward)}
                </Text>
              </View>
            </View>
          ))
        ) : (
          <EmptyState
            title="아직 TOP 행동이 없어요"
            description="기록이 쌓이면 가장 자주 한 행동과 가장 많이 절약한 행동이 표시됩니다."
          />
        )}
        <View style={[styles.highlightBox, { backgroundColor: resolvedTheme.colors.surfaceAlt }]}>
          <Text style={[styles.highlightLabel, { color: resolvedTheme.colors.mutedText }]}>
            가장 많이 절약한 행동
          </Text>
          <Text style={[styles.highlightValue, { color: resolvedTheme.colors.text }]}>
            {report.mostSavingAction}
          </Text>
        </View>
      </Card>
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
    fontSize: 36,
    fontWeight: '900',
  },
  heroText: {
    fontSize: 14,
    lineHeight: 21,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  reportGrid: {
    gap: 12,
  },
  reportCard: {
    gap: 4,
  },
  reportLabel: {
    fontSize: 12,
  },
  reportValue: {
    fontSize: 22,
    fontWeight: '800',
  },
  rankRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  rankIndex: {
    width: 22,
    fontSize: 18,
    fontWeight: '800',
  },
  rankContent: {
    flex: 1,
    gap: 2,
  },
  rankTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  rankMeta: {
    fontSize: 13,
  },
  highlightBox: {
    borderRadius: 18,
    padding: 14,
    gap: 4,
  },
  highlightLabel: {
    fontSize: 12,
  },
  highlightValue: {
    fontSize: 18,
    fontWeight: '800',
  },
});
