import type { Forecast, Place, TemperatureUnit } from '../types/weather';
import HourlyForecast from './HourlyForecast';
import OutdoorWindowCard from './OutdoorWindowCard';
import RainOutlook from './RainOutlook';
import SunSafetyCard from './SunSafetyCard';
import WeatherHero from './WeatherHero';

type Props = {
  place: Place;
  forecast: Forecast | null;
  loading: boolean;
  unit: TemperatureUnit;
  favorite: boolean;
  onToggleFavorite: () => void;
  onToggleUnit: () => void;
  onRefresh: () => void;
  onShare: () => void;
};

export default function TodayPage({
  place,
  forecast,
  loading,
  unit,
  favorite,
  onToggleFavorite,
  onToggleUnit,
  onRefresh,
  onShare,
}: Props) {
  return (
    <>
      <WeatherHero
        place={place}
        forecast={forecast}
        loading={loading}
        refreshing={loading && forecast !== null}
        favorite={favorite}
        unit={unit}
        onToggleFavorite={onToggleFavorite}
        onToggleUnit={onToggleUnit}
        onRefresh={onRefresh}
        onShare={onShare}
      />
      <HourlyForecast forecast={forecast} loading={loading} unit={unit} />
      <RainOutlook forecast={forecast} />
      <OutdoorWindowCard forecast={forecast} />
      <SunSafetyCard forecast={forecast} />
    </>
  );
}
