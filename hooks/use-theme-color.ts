/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { ColorsByTheme } from '@/constants/styles/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function useThemeColor() {
  const theme = useColorScheme() ?? 'light';
  return ColorsByTheme[theme];
}
