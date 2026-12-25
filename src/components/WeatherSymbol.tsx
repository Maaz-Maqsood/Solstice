import ArrowDownRight from 'lucide-react-native/icons/arrow-down-right';
import ArrowUpRight from 'lucide-react-native/icons/arrow-up-right';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import Eye from 'lucide-react-native/icons/eye';
import Gauge from 'lucide-react-native/icons/gauge';
import MapPin from 'lucide-react-native/icons/map-pin';
import Navigation from 'lucide-react-native/icons/navigation';
import RefreshCw from 'lucide-react-native/icons/refresh-cw';
import Search from 'lucide-react-native/icons/search';
import Settings from 'lucide-react-native/icons/settings';
import Star from 'lucide-react-native/icons/star';
import X from 'lucide-react-native/icons/x';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import type { ComponentProps } from 'react';
import type { IconName } from '../types/weather';

type Props = {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
  fill?: string;
};

type MaterialIconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

const weatherIcons: Partial<Record<IconName, MaterialIconName>> = {
  sun: 'weather-sunny',
  moon: 'weather-night',
  cloudSun: 'weather-partly-cloudy',
  cloudMoon: 'weather-night-partly-cloudy',
  cloud: 'weather-cloudy',
  fog: 'weather-fog',
  drizzle: 'weather-rainy',
  rain: 'weather-pouring',
  snow: 'weather-snowy-heavy',
  thunderstorm: 'weather-lightning-rainy',
  wind: 'weather-windy',
  humidity: 'water-percent',
  thermometer: 'thermometer',
  sunrise: 'weather-sunset-up',
  sunset: 'weather-sunset-down',
};

const icons: Partial<Record<IconName, typeof ChevronLeft>> = {
  chevronLeft: ChevronLeft,
  eye: Eye,
  gauge: Gauge,
  navigation: Navigation,
  search: Search,
  settings: Settings,
  refresh: RefreshCw,
  star: Star,
  close: X,
  pin: MapPin,
  arrowUpRight: ArrowUpRight,
  arrowDownRight: ArrowDownRight,
};

export default function WeatherSymbol({ name, size = 20, color = '#85877F', strokeWidth = 1.8, fill = 'none' }: Props) {
  const weatherIcon = weatherIcons[name];
  if (weatherIcon) {
    return <MaterialCommunityIcons name={weatherIcon} size={size} color={color} />;
  }

  const Icon = icons[name];
  if (!Icon) throw new Error(`No icon registered for "${name}".`);
  return <Icon size={size} color={color} strokeWidth={strokeWidth} fill={fill} />;
}
