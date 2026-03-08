import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Feather } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { getNavigationTheme } from '../theme';
import { BadgeUnlockModal } from '../components/BadgeUnlockModal';
import { RootStackParamList } from './types';
import { HomeScreen } from '../screens/HomeScreen';
import { TodayScreen } from '../screens/TodayScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { BadgesScreen } from '../screens/BadgesScreen';
import { ReportsScreen } from '../screens/ReportsScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { ActionFormScreen } from '../screens/ActionFormScreen';
import { LogFormScreen } from '../screens/LogFormScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<RootStackParamList>();

function Tabs() {
  const { resolvedTheme } = useAppContext();

  return (
    <Tab.Navigator
      screenOptions={({ route, navigation }) => ({
        headerStyle: {
          backgroundColor: resolvedTheme.colors.surface,
        },
        headerTintColor: resolvedTheme.colors.text,
        tabBarStyle: {
          backgroundColor: resolvedTheme.colors.surface,
          borderTopColor: resolvedTheme.colors.border,
          height: 66,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: resolvedTheme.colors.primary,
        tabBarInactiveTintColor: resolvedTheme.colors.mutedText,
        headerRight:
          route.name === '홈'
            ? () => (
                <Pressable onPress={() => navigation.getParent()?.navigate('Settings')}>
                  <Feather name="settings" size={20} color={resolvedTheme.colors.text} />
                </Pressable>
              )
            : undefined,
        tabBarIcon: ({ color, size }) => {
          const iconMap: Record<string, keyof typeof Feather.glyphMap> = {
            홈: 'home',
            오늘: 'check-circle',
            히스토리: 'calendar',
            배지: 'award',
            리포트: 'bar-chart-2',
          };
          return <Feather name={iconMap[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="홈" component={HomeScreen} />
      <Tab.Screen name="오늘" component={TodayScreen} />
      <Tab.Screen name="히스토리" component={HistoryScreen} />
      <Tab.Screen name="배지" component={BadgesScreen} />
      <Tab.Screen name="리포트" component={ReportsScreen} />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  const { state, isHydrated, resolvedTheme } = useAppContext();

  if (!isHydrated) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: resolvedTheme.colors.background,
          gap: 12,
        }}
      >
        <ActivityIndicator color={resolvedTheme.colors.primary} />
        <Text style={{ color: resolvedTheme.colors.mutedText }}>데이터를 불러오는 중...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer theme={getNavigationTheme(resolvedTheme)}>
      <Stack.Navigator>
        {!state.settings.hasCompletedOnboarding ? (
          <Stack.Screen
            name="MainTabs"
            component={OnboardingScreen}
            options={{ headerShown: false }}
          />
        ) : (
          <>
            <Stack.Screen
              name="MainTabs"
              component={Tabs}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="ActionForm"
              component={ActionFormScreen}
              options={{ title: '행동 추가/편집' }}
            />
            <Stack.Screen
              name="LogForm"
              component={LogFormScreen}
              options={{ title: '기록 추가/수정' }}
            />
            <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: '설정' }} />
          </>
        )}
      </Stack.Navigator>
      <BadgeUnlockModal />
    </NavigationContainer>
  );
}
