import React, { useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppScreen } from '../components/AppScreen';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { BASE_CATEGORIES } from '../constants/categories';
import { useAppContext } from '../context/AppContext';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ActionForm'>;

const ICON_SUGGESTIONS = ['✨', '🏃', '📘', '📚', '💸', '🍱', '💧', '🌿', '🧠', '☁️'];

export function ActionFormScreen({ route, navigation }: Props) {
  const { state, upsertAction, deleteAction, resolvedTheme } = useAppContext();
  const editingAction = state.actions.find((action) => action.id === route.params?.actionId);
  const categories = useMemo(
    () => [...BASE_CATEGORIES, ...state.customCategories],
    [state.customCategories]
  );

  const [title, setTitle] = useState(editingAction?.title ?? '');
  const [category, setCategory] = useState(editingAction?.category ?? '커스텀');
  const [reward, setReward] = useState(String(editingAction?.reward ?? 100));
  const [repeatable, setRepeatable] = useState(editingAction?.repeatable ?? false);
  const [dailyLimit, setDailyLimit] = useState(String(editingAction?.dailyLimit ?? 1));
  const [icon, setIcon] = useState(editingAction?.icon ?? '✨');

  const save = () => {
    if (!title.trim()) {
      Alert.alert('행동명을 입력해주세요');
      return;
    }

    upsertAction({
      id: editingAction?.id,
      title,
      category,
      reward: Number(reward) || 0,
      repeatable,
      dailyLimit: repeatable ? Number(dailyLimit) || 1 : 1,
      icon,
      isDefault: editingAction?.isDefault ?? false,
    });
    navigation.goBack();
  };

  const remove = () => {
    if (!editingAction) {
      return;
    }
    Alert.alert('행동 삭제', '이 행동을 삭제할까요? 기존 기록은 유지됩니다.', [
      { text: '취소', style: 'cancel' },
      {
        text: '삭제',
        style: 'destructive',
        onPress: () => {
          deleteAction(editingAction.id);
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
          placeholder="예: 퇴근 후 20분 스트레칭"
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
        <View style={styles.pillWrap}>
          {[...categories, '커스텀'].filter((value, index, array) => array.indexOf(value) === index).map((item) => (
            <Pressable
              key={item}
              onPress={() => setCategory(item)}
              style={[
                styles.pill,
                {
                  backgroundColor:
                    category === item
                      ? resolvedTheme.colors.primary
                      : resolvedTheme.colors.surfaceAlt,
                },
              ]}
            >
              <Text
                style={[
                  styles.pillLabel,
                  { color: category === item ? '#FFFFFF' : resolvedTheme.colors.text },
                ]}
              >
                {item}
              </Text>
            </Pressable>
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

        <View style={styles.switchRow}>
          <Text style={[styles.label, { color: resolvedTheme.colors.text }]}>하루 여러 번 기록</Text>
          <Switch
            value={repeatable}
            onValueChange={setRepeatable}
            trackColor={{ false: '#B8B8B8', true: resolvedTheme.colors.primary }}
          />
        </View>

        <Text style={[styles.label, { color: resolvedTheme.colors.text }]}>하루 최대 횟수</Text>
        <TextInput
          value={repeatable ? dailyLimit : '1'}
          onChangeText={setDailyLimit}
          editable={repeatable}
          keyboardType="number-pad"
          placeholderTextColor={resolvedTheme.colors.mutedText}
          style={[
            styles.input,
            {
              color: resolvedTheme.colors.text,
              borderColor: resolvedTheme.colors.border,
              backgroundColor: resolvedTheme.colors.surfaceAlt,
              opacity: repeatable ? 1 : 0.55,
            },
          ]}
        />

        <Text style={[styles.label, { color: resolvedTheme.colors.text }]}>아이콘</Text>
        <View style={styles.iconWrap}>
          {ICON_SUGGESTIONS.map((item) => (
            <Pressable
              key={item}
              onPress={() => setIcon(item)}
              style={[
                styles.iconChip,
                {
                  borderColor: icon === item ? resolvedTheme.colors.primary : resolvedTheme.colors.border,
                  backgroundColor: resolvedTheme.colors.surfaceAlt,
                },
              ]}
            >
              <Text style={styles.iconText}>{item}</Text>
            </Pressable>
          ))}
        </View>

        <PrimaryButton label={editingAction ? '행동 저장' : '행동 추가'} onPress={save} />
        {editingAction ? (
          <PrimaryButton label="행동 삭제" onPress={remove} secondary />
        ) : null}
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
  pillWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 999,
  },
  pillLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  iconChip: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 20,
  },
});
