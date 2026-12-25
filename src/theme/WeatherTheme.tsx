import { createContext, useContext, type ReactNode } from 'react';

export type WeatherTheme = {
  background: string;
  surface: string;
  raisedSurface: string;
  hero: string;
  text: string;
  muted: string;
  subtle: string;
  accent: string;
  accentStrong: string;
  accentSoft: string;
  border: string;
  divider: string;
  control: string;
  dangerBackground: string;
  dangerBorder: string;
  dangerText: string;
  isDark: boolean;
};

type WeatherKind = 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'stormy';

function createNightTheme(colors: {
  background: string;
  surface: string;
  raisedSurface: string;
  hero: string;
  accent: string;
  accentSoft: string;
  border: string;
}): WeatherTheme {
  return {
    ...colors,
    text: '#F4F5F7',
    muted: '#BAC5D2',
    subtle: '#8E9BAE',
    accentStrong: colors.accent,
    divider: colors.border,
    control: colors.raisedSurface,
    dangerBackground: '#492F3B',
    dangerBorder: '#704758',
    dangerText: '#FFD4DF',
    isDark: true,
  };
}

const themes: Record<WeatherKind, WeatherTheme> = {
  sunny: {
    background: '#FBF7EF',
    surface: '#FFFEFB',
    raisedSurface: '#F8F1E4',
    hero: '#F1E0BD',
    text: '#29291F',
    muted: '#756F62',
    subtle: '#9A9283',
    accent: '#C17C2C',
    accentStrong: '#925515',
    accentSoft: '#F4E7CE',
    border: '#E8DDC9',
    divider: '#EEE6D9',
    control: '#F7EDDC',
    dangerBackground: '#FCE9E6',
    dangerBorder: '#F1C9C4',
    dangerText: '#833D3B',
    isDark: false,
  },
  cloudy: {
    background: '#EEF3F1',
    surface: '#FFFFFF',
    raisedSurface: '#F6F9F7',
    hero: '#DDE8E3',
    text: '#26332F',
    muted: '#6E7D76',
    subtle: '#92A099',
    accent: '#63877A',
    accentStrong: '#42675A',
    accentSoft: '#E2ECE7',
    border: '#D9E4DE',
    divider: '#E7EEEA',
    control: '#F0F5F2',
    dangerBackground: '#FCE9E6',
    dangerBorder: '#F1C9C4',
    dangerText: '#833D3B',
    isDark: false,
  },
  rainy: {
    background: '#EDF4F8',
    surface: '#FFFFFF',
    raisedSurface: '#F5F9FC',
    hero: '#D7E7F0',
    text: '#253541',
    muted: '#667D8B',
    subtle: '#8BA0AC',
    accent: '#5686A4',
    accentStrong: '#356783',
    accentSoft: '#DDEBF2',
    border: '#D5E2E9',
    divider: '#E5EDF2',
    control: '#F0F6F9',
    dangerBackground: '#FCE9E6',
    dangerBorder: '#F1C9C4',
    dangerText: '#833D3B',
    isDark: false,
  },
  snowy: {
    background: '#F1F4FB',
    surface: '#FFFFFF',
    raisedSurface: '#F9FAFE',
    hero: '#DEE5F5',
    text: '#2D3448',
    muted: '#747F98',
    subtle: '#979FB4',
    accent: '#718BC0',
    accentStrong: '#4C669C',
    accentSoft: '#E5EAF6',
    border: '#DDE3F0',
    divider: '#E9EDF5',
    control: '#F2F4FA',
    dangerBackground: '#FCE9E6',
    dangerBorder: '#F1C9C4',
    dangerText: '#833D3B',
    isDark: false,
  },
  stormy: {
    background: '#1C2232',
    surface: '#272F43',
    raisedSurface: '#303A50',
    hero: '#35445C',
    text: '#F5F3EE',
    muted: '#C0C7D0',
    subtle: '#9FAABC',
    accent: '#EFC17B',
    accentStrong: '#EFC17B',
    accentSoft: '#3B4D62',
    border: '#4A586D',
    divider: '#435168',
    control: '#424F64',
    dangerBackground: '#492F3B',
    dangerBorder: '#704758',
    dangerText: '#FFD4DF',
    isDark: true,
  },
};

const nightThemes: Record<WeatherKind, WeatherTheme> = {
  sunny: createNightTheme({
    background: '#171D32',
    surface: '#222A42',
    raisedSurface: '#2A3550',
    hero: '#34415D',
    accent: '#F0C77F',
    accentSoft: '#38445B',
    border: '#414D65',
  }),
  cloudy: createNightTheme({
    background: '#1B242F',
    surface: '#27333F',
    raisedSurface: '#303D49',
    hero: '#374753',
    accent: '#A9C6B9',
    accentSoft: '#33443F',
    border: '#45545C',
  }),
  rainy: createNightTheme({
    background: '#152435',
    surface: '#203347',
    raisedSurface: '#293D52',
    hero: '#304A61',
    accent: '#8EC5E2',
    accentSoft: '#2B4357',
    border: '#3B5368',
  }),
  snowy: createNightTheme({
    background: '#1D2238',
    surface: '#292F49',
    raisedSurface: '#333B58',
    hero: '#3C4B69',
    accent: '#B9C9F0',
    accentSoft: '#3A4560',
    border: '#4A5671',
  }),
  stormy: createNightTheme({
    background: '#1B1D30',
    surface: '#282A40',
    raisedSurface: '#34354D',
    hero: '#41445F',
    accent: '#F1B6A1',
    accentSoft: '#493747',
    border: '#505168',
  }),
};

const ThemeContext = createContext<WeatherTheme>(themes.sunny);

function getWeatherKind(weatherCode?: number): WeatherKind {
  if (weatherCode === undefined) return 'sunny';
  if (weatherCode >= 95) return 'stormy';
  if (
    (weatherCode >= 71 && weatherCode <= 77)
    || (weatherCode >= 85 && weatherCode <= 86)
  ) return 'snowy';
  if (
    (weatherCode >= 51 && weatherCode <= 67)
    || (weatherCode >= 80 && weatherCode <= 82)
  ) return 'rainy';
  if (weatherCode >= 2) return 'cloudy';
  return 'sunny';
}

export function getWeatherTheme(weatherCode?: number, isDay = true, weatherColors = true): WeatherTheme {
  if (!weatherColors) return themes.sunny;
  const kind = getWeatherKind(weatherCode);
  return isDay ? themes[kind] : nightThemes[kind];
}

export function WeatherThemeProvider({ theme, children }: { theme: WeatherTheme; children: ReactNode }) {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useWeatherTheme() {
  return useContext(ThemeContext);
}
