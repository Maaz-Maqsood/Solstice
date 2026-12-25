import { createContext, useContext, type ReactNode } from 'react';
import { getSunnyTemperatureBand } from '../utils/weather';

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

type WeatherKind = 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'thunder' | 'stormy' | 'hurricane';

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
    background: '#FAF7EF',
    surface: '#FFFEFA',
    raisedSurface: '#F6F0E3',
    hero: '#F2E3C6',
    text: '#29271F',
    muted: '#746F64',
    subtle: '#989183',
    accent: '#D8903D',
    accentStrong: '#93551C',
    accentSoft: '#F5E7CF',
    border: '#E6DDCC',
    divider: '#EEE7DA',
    control: '#F7EFDF',
    dangerBackground: '#FCE9E6',
    dangerBorder: '#F1C9C4',
    dangerText: '#833D3B',
    isDark: false,
  },
  cloudy: {
    background: '#F1F6F3',
    surface: '#FCFEFD',
    raisedSurface: '#F5FAF7',
    hero: '#E0ECE6',
    text: '#23342D',
    muted: '#63776E',
    subtle: '#8C9A92',
    accent: '#5F9B82',
    accentStrong: '#386D57',
    accentSoft: '#E1EFE7',
    border: '#D6E4DB',
    divider: '#E6EEE9',
    control: '#F1F7F3',
    dangerBackground: '#FCE9E6',
    dangerBorder: '#F1C9C4',
    dangerText: '#833D3B',
    isDark: false,
  },
  rainy: {
    background: '#EEF5F9',
    surface: '#FBFDFE',
    raisedSurface: '#F3F8FB',
    hero: '#DAEAF4',
    text: '#223543',
    muted: '#5D7280',
    subtle: '#8396A0',
    accent: '#5798BB',
    accentStrong: '#366F8D',
    accentSoft: '#DCECF5',
    border: '#D2E1E8',
    divider: '#E3EDF2',
    control: '#F0F6FA',
    dangerBackground: '#FCE9E6',
    dangerBorder: '#F1C9C4',
    dangerText: '#833D3B',
    isDark: false,
  },
  snowy: {
    background: '#F3F5FB',
    surface: '#FFFFFF',
    raisedSurface: '#F9FAFE',
    hero: '#E3EAF8',
    text: '#272F46',
    muted: '#6D7B98',
    subtle: '#909BB4',
    accent: '#7F9BE0',
    accentStrong: '#516AA7',
    accentSoft: '#E6ECFA',
    border: '#DCE3F1',
    divider: '#E8EDF6',
    control: '#F2F4FA',
    dangerBackground: '#FCE9E6',
    dangerBorder: '#F1C9C4',
    dangerText: '#833D3B',
    isDark: false,
  },
  thunder: {
    background: '#F4F0F8',
    surface: '#FFFFFF',
    raisedSurface: '#FAF7FD',
    hero: '#E8DFF2',
    text: '#30263D',
    muted: '#756882',
    subtle: '#988DA7',
    accent: '#9877C1',
    accentStrong: '#6D4A98',
    accentSoft: '#EDE4F6',
    border: '#E1D8EB',
    divider: '#EEE8F4',
    control: '#F6F1FA',
    dangerBackground: '#FCE9E6',
    dangerBorder: '#F1C9C4',
    dangerText: '#833D3B',
    isDark: false,
  },
  stormy: {
    background: '#171F30',
    surface: '#232D41',
    raisedSurface: '#2C394F',
    hero: '#354B62',
    text: '#F5F3EE',
    muted: '#C0C7D0',
    subtle: '#9FAABC',
    accent: '#F5BD78',
    accentStrong: '#F5BD78',
    accentSoft: '#3A4D63',
    border: '#4A5D72',
    divider: '#3D4E64',
    control: '#3B4B61',
    dangerBackground: '#492F3B',
    dangerBorder: '#704758',
    dangerText: '#FFD4DF',
    isDark: true,
  },
  hurricane: {
    background: '#14272E',
    surface: '#1E353E',
    raisedSurface: '#29434B',
    hero: '#35545A',
    text: '#F0F7F4',
    muted: '#B0CBC5',
    subtle: '#83A9A5',
    accent: '#8BD6C3',
    accentStrong: '#8BD6C3',
    accentSoft: '#2C4948',
    border: '#446064',
    divider: '#355257',
    control: '#304B51',
    dangerBackground: '#49323B',
    dangerBorder: '#704B55',
    dangerText: '#FFD4DF',
    isDark: true,
  },
};

const nightThemes: Record<WeatherKind, WeatherTheme> = {
  sunny: createNightTheme({
    background: '#151D32',
    surface: '#202B46',
    raisedSurface: '#2A3652',
    hero: '#344461',
    accent: '#F2C477',
    accentSoft: '#35435C',
    border: '#46536C',
  }),
  cloudy: createNightTheme({
    background: '#192725',
    surface: '#243632',
    raisedSurface: '#2D423D',
    hero: '#384E47',
    accent: '#A6D9BE',
    accentSoft: '#304940',
    border: '#42584F',
  }),
  rainy: createNightTheme({
    background: '#13283A',
    surface: '#1D3549',
    raisedSurface: '#274257',
    hero: '#34536B',
    accent: '#8CCDF1',
    accentSoft: '#2B465D',
    border: '#3B566A',
  }),
  snowy: createNightTheme({
    background: '#20263D',
    surface: '#2C3450',
    raisedSurface: '#37415E',
    hero: '#465574',
    accent: '#C3D2FF',
    accentSoft: '#3E4A69',
    border: '#4E5B79',
  }),
  thunder: createNightTheme({
    background: '#241D35',
    surface: '#332845',
    raisedSurface: '#3D3252',
    hero: '#4D4064',
    accent: '#D0A7F0',
    accentSoft: '#453653',
    border: '#584A6C',
  }),
  stormy: createNightTheme({
    background: '#1A1D33',
    surface: '#282B45',
    raisedSurface: '#353953',
    hero: '#444966',
    accent: '#FFC09D',
    accentSoft: '#4D3B4F',
    border: '#525674',
  }),
  hurricane: createNightTheme({
    background: '#14282F',
    surface: '#20383E',
    raisedSurface: '#2B474B',
    hero: '#39575A',
    accent: '#95E4D0',
    accentSoft: '#31504E',
    border: '#435F60',
  }),
};

const coolSunnyTheme: WeatherTheme = {
  ...themes.sunny,
  background: '#F1F7FC',
  surface: '#FCFEFF',
  raisedSurface: '#F6FAFD',
  hero: '#D9EAF4',
  text: '#263944',
  muted: '#617782',
  subtle: '#8A9DA5',
  accent: '#71AFC6',
  accentStrong: '#477F95',
  accentSoft: '#E2F0F6',
  border: '#D4E4EB',
  divider: '#E5EEF2',
  control: '#F1F7FA',
};

const hotSunnyTheme: WeatherTheme = {
  ...themes.sunny,
  background: '#FFF4F0',
  surface: '#FFFCFA',
  raisedSurface: '#FAEBE5',
  hero: '#F2D1C9',
  text: '#3B2828',
  muted: '#7C5954',
  subtle: '#A08079',
  accent: '#C65042',
  accentStrong: '#9E342F',
  accentSoft: '#FBE4DD',
  border: '#EED5CE',
  divider: '#F4E4DE',
  control: '#F9EAE4',
};

const coolSunnyNightTheme = createNightTheme({
  background: '#172536',
  surface: '#22374A',
  raisedSurface: '#2C4356',
  hero: '#364F61',
  accent: '#9ACFDD',
  accentSoft: '#2D4556',
  border: '#455D6E',
});

const hotSunnyNightTheme = createNightTheme({
  background: '#27191D',
  surface: '#382329',
  raisedSurface: '#432B33',
  hero: '#58353A',
  accent: '#FF9583',
  accentSoft: '#4C3137',
  border: '#604248',
});

const ThemeContext = createContext<WeatherTheme>(themes.sunny);

function getWeatherKind(
  weatherCode?: number,
  windSpeed = 0,
  windGusts = 0,
): WeatherKind {
  if (windSpeed >= 74 || windGusts >= 90) return 'hurricane';
  if (weatherCode === undefined) return 'sunny';
  if (weatherCode >= 96) return 'stormy';
  if (weatherCode === 95) return 'thunder';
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

export function getWeatherTheme(
  weatherCode?: number,
  isDay = true,
  weatherColors = true,
  windSpeed = 0,
  windGusts = 0,
  temperatureF?: number,
): WeatherTheme {
  if (!weatherColors) return themes.sunny;
  const kind = getWeatherKind(weatherCode, windSpeed, windGusts);
  if (kind === 'sunny') {
    const temperatureBand = temperatureF === undefined
      ? 'moderate'
      : getSunnyTemperatureBand(temperatureF);
    if (temperatureBand === 'cool') {
      return isDay ? coolSunnyTheme : coolSunnyNightTheme;
    }
    if (temperatureBand === 'hot') {
      return isDay ? hotSunnyTheme : hotSunnyNightTheme;
    }
  }
  return isDay ? themes[kind] : nightThemes[kind];
}

export function WeatherThemeProvider({ theme, children }: { theme: WeatherTheme; children: ReactNode }) {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useWeatherTheme() {
  return useContext(ThemeContext);
}
