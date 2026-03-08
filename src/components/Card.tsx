import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { useAppContext } from '../context/AppContext';

export function Card({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const { resolvedTheme } = useAppContext();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: resolvedTheme.colors.surface,
          borderColor: resolvedTheme.colors.border,
          shadowColor: resolvedTheme.mode === 'dark' ? '#000000' : '#2A2A2A',
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 18,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 2,
    gap: 10,
  },
});
