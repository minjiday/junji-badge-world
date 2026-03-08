import React, { useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { AppScreen } from '../components/AppScreen';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { BASE_CATEGORIES } from '../constants/categories';
import { useAppContext } from '../context/AppContext';

export function SettingsScreen() {
  const {
    state,
    setGoals,
    addCategory,
    removeCategory,
    resetData,
    setThemeMode,
    resolvedTheme,
  } = useAppContext();
  const [rewardGoal, setRewardGoal] = useState(String(state.goals.dailyRewardGoal));
  const [countGoal, setCountGoal] = useState(String(state.goals.dailyActionCountGoal));
  const [categoryInput, setCategoryInput] = useState('');

  const categoriesInUse = useMemo(
    () => new Set(state.actions.map((action) => action.category)),
    [state.actions]
  );

  const saveGoals = () => {
    setGoals({
      dailyRewardGoal: Number(rewardGoal) || 0,
      dailyActionCountGoal: Number(countGoal) || 0,
    });
    Alert.alert('저장됨', '하루 목표가 업데이트되었습니다.');
  };

  const addNewCategory = () => {
    if (!categoryInput.trim()) {
      return;
    }
    addCategory(categoryInput.trim());
    setCategoryInput('');
  };

  const confirmReset = () => {
    Alert.alert('데이터 초기화', '모든 기록, 배지, 커스텀 행동을 초기화할까요?', [
      { text: '취소', style: 'cancel' },
      { text: '초기화', style: 'destructive', onPress: resetData },
    ]);
  };

  return (
    <AppScreen>
      <Card>
        <Text style={[styles.sectionTitle, { color: resolvedTheme.colors.text }]}>목표 설정</Text>
        <Text style={[styles.label, { color: resolvedTheme.colors.text }]}>하루 목표 보상금</Text>
        <TextInput
          value={rewardGoal}
          onChangeText={setRewardGoal}
          keyboardType="number-pad"
          style={[
            styles.input,
            {
              color: resolvedTheme.colors.text,
              borderColor: resolvedTheme.colors.border,
              backgroundColor: resolvedTheme.colors.surfaceAlt,
            },
          ]}
        />
        <Text style={[styles.label, { color: resolvedTheme.colors.text }]}>하루 목표 행동 개수</Text>
        <TextInput
          value={countGoal}
          onChangeText={setCountGoal}
          keyboardType="number-pad"
          style={[
            styles.input,
            {
              color: resolvedTheme.colors.text,
              borderColor: resolvedTheme.colors.border,
              backgroundColor: resolvedTheme.colors.surfaceAlt,
            },
          ]}
        />
        <PrimaryButton label="목표 저장" onPress={saveGoals} />
      </Card>

      <Card>
        <Text style={[styles.sectionTitle, { color: resolvedTheme.colors.text }]}>카테고리 관리</Text>
        <TextInput
          value={categoryInput}
          onChangeText={setCategoryInput}
          placeholder="새 카테고리 추가"
          placeholderTextColor={resolvedTheme.colors.mutedText}
          style={[
            styles.input,
            {
              color: resolvedTheme.colors.text,
              borderColor: resolvedTheme.colors.border,
              backgroundColor: resolvedTheme.colors.surfaceAlt,
            },
          ]}
        />
        <PrimaryButton label="카테고리 추가" onPress={addNewCategory} secondary />
        <View style={styles.categoryGroup}>
          {[...BASE_CATEGORIES, ...state.customCategories].map((category) => {
            const removable = state.customCategories.includes(category) && !categoriesInUse.has(category);
            return (
              <View
                key={category}
                style={[
                  styles.categoryRow,
                  {
                    backgroundColor: resolvedTheme.colors.surfaceAlt,
                    borderColor: resolvedTheme.colors.border,
                  },
                ]}
              >
                <Text style={[styles.categoryName, { color: resolvedTheme.colors.text }]}>{category}</Text>
                {removable ? (
                  <Pressable onPress={() => removeCategory(category)}>
                    <Text style={[styles.removeLabel, { color: resolvedTheme.colors.danger }]}>삭제</Text>
                  </Pressable>
                ) : (
                  <Text style={[styles.fixedLabel, { color: resolvedTheme.colors.mutedText }]}>
                    {state.customCategories.includes(category) ? '사용 중' : '기본'}
                  </Text>
                )}
              </View>
            );
          })}
        </View>
      </Card>

      <Card>
        <View style={styles.switchRow}>
          <View style={styles.switchContent}>
            <Text style={[styles.sectionTitle, { color: resolvedTheme.colors.text }]}>다크 모드</Text>
            <Text style={[styles.helper, { color: resolvedTheme.colors.mutedText }]}>
              감성적인 야간 생산성 화면으로 전환합니다.
            </Text>
          </View>
          <Switch
            value={state.settings.themeMode === 'dark'}
            onValueChange={(value) => setThemeMode(value ? 'dark' : 'light')}
            trackColor={{ false: '#B8B8B8', true: resolvedTheme.colors.primary }}
          />
        </View>
      </Card>

      <Card>
        <Text style={[styles.sectionTitle, { color: resolvedTheme.colors.text }]}>보상 단위 안내</Text>
        <Text style={[styles.helper, { color: resolvedTheme.colors.mutedText }]}>
          앱 안의 금액은 실제 송금이 아니라, 스스로의 좋은 선택을 시각화하는 성취 보상금입니다.
        </Text>
      </Card>

      <PrimaryButton label="데이터 초기화" onPress={confirmReset} secondary />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
  },
  input: {
    minHeight: 48,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  categoryGroup: {
    gap: 10,
  },
  categoryRow: {
    minHeight: 48,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '700',
  },
  removeLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  fixedLabel: {
    fontSize: 12,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
    alignItems: 'center',
  },
  switchContent: {
    flex: 1,
    gap: 4,
  },
  helper: {
    fontSize: 14,
    lineHeight: 21,
  },
});
