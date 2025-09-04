import React from 'react';
import { StyleSheet, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { Text } from '@/components/Themed';
import { useThemeColor } from '@/hooks/useThemeColor';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

export function Button({ title, variant = 'primary', style, ...props }: ButtonProps) {
  const backgroundColor = useThemeColor(
    variant === 'primary' ? '#3b82f6' : variant === 'secondary' ? '#f3f4f6' : 'transparent',
    variant === 'primary' ? '#60a5fa' : variant === 'secondary' ? '#374151' : 'transparent',
    variant === 'primary' ? 'primary' : undefined
  );
  
  const textColor = useThemeColor(
    variant === 'primary' ? '#ffffff' : variant === 'secondary' ? '#111827' : '#3b82f6',
    variant === 'primary' ? '#111827' : variant === 'secondary' ? '#f9fafb' : '#60a5fa',
    variant === 'primary' ? undefined : 'text'
  );
  
  const borderColor = useThemeColor(
    '#e5e7eb',
    '#374151',
    'border'
  );

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor },
        variant === 'outline' && { borderColor, borderWidth: 1 },
        style,
      ]}
      {...props}
    >
      <Text style={[styles.text, { color: textColor }]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});