import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';

export function useThemeColor(
  lightColor: string,
  darkColor: string,
  colorName?: keyof typeof Colors.light & keyof typeof Colors.dark
) {
  const theme = useColorScheme() ?? 'light';
  
  if (colorName) {
    return Colors[theme][colorName];
  }
  
  return theme === 'dark' ? darkColor : lightColor;
}