import { DefaultTheme, DarkTheme, Theme as NavigationTheme } from '@react-navigation/native';

export interface AppTheme {
  mode: 'light' | 'dark';
  colors: {
    background: string;
    surface: string;
    surfaceAlt: string;
    text: string;
    mutedText: string;
    border: string;
    primary: string;
    primarySoft: string;
    success: string;
    danger: string;
    warning: string;
    chart: string[];
    overlay: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  radius: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
    pill: number;
  };
}

export const lightTheme: AppTheme = {
  mode: 'light',
  colors: {
    background: '#F6F2EB',
    surface: '#FFFFFF',
    surfaceAlt: '#F0E9DC',
    text: '#191A17',
    mutedText: '#6C6D68',
    border: '#E8DFD1',
    primary: '#1D7C57',
    primarySoft: '#DFF3EA',
    success: '#1D7C57',
    danger: '#C1554A',
    warning: '#C28A2C',
    chart: ['#1D7C57', '#3B82F6', '#D97706', '#8B5CF6', '#E05D5D'],
    overlay: 'rgba(25,26,23,0.08)',
  },
  spacing: {
    xs: 6,
    sm: 10,
    md: 16,
    lg: 22,
    xl: 30,
  },
  radius: {
    sm: 10,
    md: 16,
    lg: 22,
    xl: 30,
    pill: 999,
  },
};

export const darkTheme: AppTheme = {
  mode: 'dark',
  colors: {
    background: '#121311',
    surface: '#1C1E1B',
    surfaceAlt: '#252824',
    text: '#F7F4EC',
    mutedText: '#B4B0A6',
    border: '#2F342E',
    primary: '#6BD2A5',
    primarySoft: '#19372B',
    success: '#6BD2A5',
    danger: '#F28B82',
    warning: '#F5C56A',
    chart: ['#6BD2A5', '#7CB5FF', '#F6B15A', '#B994FF', '#FF928A'],
    overlay: 'rgba(247,244,236,0.1)',
  },
  spacing: {
    xs: 6,
    sm: 10,
    md: 16,
    lg: 22,
    xl: 30,
  },
  radius: {
    sm: 10,
    md: 16,
    lg: 22,
    xl: 30,
    pill: 999,
  },
};

export function getNavigationTheme(theme: AppTheme): NavigationTheme {
  const base = theme.mode === 'dark' ? DarkTheme : DefaultTheme;

  return {
    ...base,
    colors: {
      ...base.colors,
      background: theme.colors.background,
      card: theme.colors.surface,
      text: theme.colors.text,
      border: theme.colors.border,
      primary: theme.colors.primary,
      notification: theme.colors.warning,
    },
  };
}
