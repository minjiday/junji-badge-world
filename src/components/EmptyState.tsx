import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppContext } from '../context/AppContext';

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const { resolvedTheme } = useAppContext();

  return (
    <View
      style={[
        styles.wrapper,
        {
          backgroundColor: resolvedTheme.colors.surfaceAlt,
          borderColor: resolvedTheme.colors.border,
        },
      ]}
    >
      <Text style={[styles.title, { color: resolvedTheme.colors.text }]}>{title}</Text>
      <Text style={[styles.description, { color: resolvedTheme.colors.mutedText }]}>
        {description}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    gap: 6,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
  },
});
