import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppScreen } from '../components/AppScreen';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { BASE_CATEGORIES } from '../constants/categories';
import { useAppContext } from '../context/AppContext';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'LogForm'>;

function formatDateInput(dateLike: string) {
  const date = new Date(dateLike);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate()
  ).padStart(2, '0')}`;
}

function formatTimeInput(dateLike: string) {
  const date = new Date(dateLike);
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function buildIsoString(dateText: string, timeText: string) {
  const [year, month, day] = dateText.split('-').map(Number);
  const [hour, minute] = timeText.split(':').map(Number);
  const next = new Date(
    Number.isFinite(year) ? year : new Date().getFullYear(),
    Number.isFinite(month) ? month - 1 : new Date().getMonth(),
    Number.isFinite(day) ? day : new Date().getDate(),
    Number.isFinite(hour) ? hour : new Date().getHours(),
    Number.isFinite(minute) ? minute : new Date().getMinutes()
  );
  return next.toISOString();
}

export function LogFormScreen({ route, navigation }: Props) {
  const { state, addLog, updateLog, deleteLog, resolvedTheme } = useAppContext();
  const editingLog = state.logs.find((log) => log.id === route.params?.logId);
  const sourceAction =
    state.actions.find((action) => action.id === route.params?.actionId) ??
    state.actions.find((action) => action.id === editingLog?.actionId);

  const initialCreatedAt = editingLog?.createdAt ?? new Date().toISOString();
  const [title, setTitle] = useState(editingLog?.titleSnapshot ?? sourceAction?.title ?? '');
  const [category, setCategory] = useState(
    editingLog?.categorySnapshot ?? sourceAction?.category ?? '커스텀'
  );
  const [reward, setReward] = useState(
    String(editingLog?.rewardSnapshot ?? sourceAction?.reward ?? 0)
  );
  const [memo, setMemo] = useState(editingLog?.memo ?? '');
  const [dateText, setDateText] = useState(formatDateInput(initialCreatedAt));
  const [timeText, setTimeText] = useState(formatTimeInput(initialCreatedAt));

  const save = () => {
    if (!title.trim()) {
      Alert.alert('행동명을 입력해주세요');
      return;
    }

    const createdAt = buildIsoString(dateText, timeText);

    if (editingLog) {
      updateLog({
        ...editingLog,
        titleSnapshot: title.trim(),
        categorySnapshot: category,
        rewardSnapshot: Number(reward) || 0,
        memo: memo.trim(),
        createdAt,
      });
    } else {
      addLog({
        actionId: sourceAction?.id ?? route.params?.actionId ?? 'manual-log',
        titleSnapshot: title.trim(),
        categorySnapshot: category,
        rewardSnapshot: Number(reward) || 0,
        memo: memo.trim(),
        createdAt,
      });
    }

    navigation.goBack();
  };

  const remove = () => {
    if (!editingLog) {
      return;
    }
    Alert.alert('기록 삭제', '이 기록을 삭제할까요?', [
      { text: '취소', style: 'cancel' },
      {
        text: '삭제',
        style: 'destructive',
        onPress: () => {
          deleteLog(editingLog.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <AppScreen>
      <Card>
        <Text style={[styles.label, { color: resolvedTheme.colors.text }]}>행동명</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="오늘의 행동"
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

        <Text style={[styles.label, { color: resolvedTheme.colors.text }]}>카테고리</Text>
        <View style={styles.row}>
          {[...BASE_CATEGORIES, ...state.customCategories, '커스텀']
            .filter((value, index, array) => array.indexOf(value) === index)
            .map((item) => (
              <Text
                key={item}
                onPress={() => setCategory(item)}
                style={[
                  styles.pill,
                  {
                    color: category === item ? '#FFFFFF' : resolvedTheme.colors.text,
                    backgroundColor:
                      category === item
                        ? resolvedTheme.colors.primary
                        : resolvedTheme.colors.surfaceAlt,
                  },
                ]}
              >
                {item}
              </Text>
            ))}
        </View>

        <Text style={[styles.label, { color: resolvedTheme.colors.text }]}>보상 금액</Text>
        <TextInput
          value={reward}
          onChangeText={setReward}
          keyboardType="number-pad"
          placeholder="100"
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

        <Text style={[styles.label, { color: resolvedTheme.colors.text }]}>메모</Text>
        <TextInput
          value={memo}
          onChangeText={setMemo}
          placeholder="선택 사항"
          multiline
          placeholderTextColor={resolvedTheme.colors.mutedText}
          style={[
            styles.input,
            styles.memoInput,
            {
              color: resolvedTheme.colors.text,
              borderColor: resolvedTheme.colors.border,
              backgroundColor: resolvedTheme.colors.surfaceAlt,
            },
          ]}
        />

        <View style={styles.datetimeRow}>
          <View style={styles.datetimeField}>
            <Text style={[styles.label, { color: resolvedTheme.colors.text }]}>날짜</Text>
            <TextInput
              value={dateText}
              onChangeText={setDateText}
              placeholder="2026-03-08"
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
          </View>
          <View style={styles.datetimeField}>
            <Text style={[styles.label, { color: resolvedTheme.colors.text }]}>시간</Text>
            <TextInput
              value={timeText}
              onChangeText={setTimeText}
              placeholder="07:30"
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
          </View>
        </View>

        <PrimaryButton label={editingLog ? '기록 저장' : '기록 추가'} onPress={save} />
        {editingLog ? <PrimaryButton label="기록 삭제" onPress={remove} secondary /> : null}
      </Card>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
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
  memoInput: {
    minHeight: 98,
    paddingTop: 14,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 999,
    overflow: 'hidden',
    fontSize: 13,
    fontWeight: '700',
  },
  datetimeRow: {
    flexDirection: 'row',
    gap: 12,
  },
  datetimeField: {
    flex: 1,
    gap: 8,
  },
});
