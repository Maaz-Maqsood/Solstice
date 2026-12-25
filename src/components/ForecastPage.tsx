import type { Forecast, Place, TemperatureUnit } from '../types/weather';
import PageHeading from './PageHeading';
import WeeklyForecast from './WeeklyForecast';
import RainOutlook from './RainOutlook';

type Props = {
  place: Place;
  forecast: Forecast | null;
  loading: boolean;
  unit: TemperatureUnit;
  onSelectDay: (dayIndex: number) => void;
};

export default function ForecastPage({ place, forecast, loading, unit, onSelectDay }: Props) {
  return (
    <>
      <PageHeading title="7-day forecast" place={place} subtitle="Tap a day to explore its hourly weather and details." />
      <WeeklyForecast forecast={forecast} loading={loading} unit={unit} onSelectDay={onSelectDay} />
      <RainOutlook forecast={forecast} />
    </>
  );
}
