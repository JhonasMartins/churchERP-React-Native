import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { useThemeColor } from '@/hooks/useThemeColor';

interface CardProps extends ViewProps {
  variant?: 'default' | 'outlined';
}

export function Card({ style, variant = 'default', ...props }: CardProps) {
  const backgroundColor = useThemeColor(
    '#ffffff',
    '#1f2937',
    variant === 'outlined' ? undefined : 'card'
  );
  
  const borderColor = useThemeColor(
    '#e5e7eb',
    '#374151',
    'border'
  );

  return (
    <View
      style={[
        styles.card,
        { backgroundColor },
        variant === 'outlined' && { borderColor, borderWidth: 1 },
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
});