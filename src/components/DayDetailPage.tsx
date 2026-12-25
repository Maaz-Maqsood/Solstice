import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { Forecast, Place, TemperatureUnit } from '../types/weather';
import { useSettings } from '../settings/SettingsContext';
import { useWeatherTheme } from '../theme/WeatherTheme';
import {
  formatDuration,
  formatHour,
  formatLocalTime,
  formatPrecipitation,
  formatTemperature,
  formatWind,
  weatherDetails,
} from '../utils/weather';
import PageHeading from './PageHeading';
import SectionTitle from './SectionTitle';
import SolarPath from './SolarPath';
import WeatherMetricCard from './WeatherMetricCard';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  place: Place;
  forecast: Forecast | null;
  dayIndex: number;
  unit: TemperatureUnit;
  onBack: () => void;
};

export default function DayDetailPage({ place, forecast, dayIndex, unit, onBack }: Props) {
  const theme = useWeatherTheme();
  const { settings } = useSettings();
  const day = forecast?.daily.time[dayIndex];

  if (!forecast || !day) return null;

  const condition = weatherDetails(forecast.daily.weather_code[dayIndex]);
  const dateLabel = new Date(`${day}T12:00:00`).toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
  const rainChance = forecast.daily.precipitation_probability_max[dayIndex];
  const hourlyEntries = forecast.hourly.time
    .map((time, index) => ({ time, index }))
    .filter((entry) => entry.time.startsWith(`${day}T`));

  return (
    <>
      <Pressable accessibilityRole="button" accessibilityLabel="Back to 7-day forecast" onPress={onBack} style={styles.backButton}>
        <WeatherSymbol name="chevronLeft" size={17} color={theme.accentStrong} />
        <Text style={[styles.backText, { color: theme.accentStrong }]}>7-day forecast</Text>
      </Pressable>
      <PageHeading title={dateLabel} place={place} subtitle={condition.label} />

      <View style={[styles.summary, { backgroundColor: theme.hero }]}>
        <View style={styles.conditionBlock}>
          <WeatherSymbol name={condition.icon} size={28} color={theme.accentStrong} />
          <Text numberOfLines={1} style={[styles.conditionText, { color: theme.text }]}>{condition.label}</Text>
        </View>
        <View style={styles.temperatureRange}>
          <View style={styles.rangeItem}>
            <Text style={[styles.rangeLabel, { color: theme.muted }]}>HIGH</Text>
            <Text style={[styles.high, { color: theme.text }]}>{formatTemperature(forecast.daily.temperature_2m_max[dayIndex], unit)}°</Text>
          </View>
          <View style={styles.rangeItem}>
            <Text style={[styles.rangeLabel, { color: theme.muted }]}>LOW</Text>
            <Text style={[styles.low, { color: theme.text }]}>{formatTemperature(forecast.daily.temperature_2m_min[dayIndex], unit)}°</Text>
          </View>
        </View>
      </View>

      <SolarPath forecast={forecast} dayIndex={dayIndex} />

      <View style={styles.metrics}>
        <WeatherMetricCard label="UV MAX" value={forecast.daily.uv_index_max[dayIndex].toFixed(1)} icon="sun" />
        <WeatherMetricCard label="RAIN CHANCE" value={rainChance === null ? '—' : `${rainChance}%`} icon="rain" />
        <WeatherMetricCard label="RAINFALL" value={formatPrecipitation(forecast.daily.precipitation_sum[dayIndex], unit)} icon="rain" />
        <WeatherMetricCard label="MAX WIND" value={formatWind(forecast.daily.wind_speed_10m_max[dayIndex], unit)} icon="wind" />
        <WeatherMetricCard label="MAX WIND GUST" value={formatWind(forecast.daily.wind_gusts_10m_max[dayIndex], unit)} icon="wind" />
        <WeatherMetricCard label="SUNRISE" value={formatLocalTime(forecast.daily.sunrise[dayIndex], settings.timeFormat)} icon="sunrise" />
        <WeatherMetricCard label="SUNSET" value={formatLocalTime(forecast.daily.sunset[dayIndex], settings.timeFormat)} icon="sunset" />
        <WeatherMetricCard label="DAYLIGHT" value={formatDuration(forecast.daily.daylight_duration[dayIndex])} icon="sun" />
      </View>

      <View style={styles.hourlySection}>
        <SectionTitle trailing="LOCAL TIME">Hour by hour</SectionTitle>
        {hourlyEntries.length > 0 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hourlyList}>
            {hourlyEntries.map(({ time, index }) => {
              const hourlyCondition = weatherDetails(
                forecast.hourly.weather_code[index],
                forecast.hourly.is_day[index] === 1,
              );
              const probability = forecast.hourly.precipitation_probability[index];
              return (
                <View key={time} style={[styles.hourCard, { backgroundColor: theme.surface }]}>
                  <Text style={[styles.hourText, { color: theme.muted }]}>{formatHour(time, settings.timeFormat)}</Text>
                  <WeatherSymbol name={hourlyCondition.icon} size={21} color={theme.accentStrong} />
                  <Text style={[styles.hourTemperature, { color: theme.text }]}>
                    {formatTemperature(forecast.hourly.temperature_2m[index], unit)}°
                  </Text>
                  <Text style={[styles.rainProbability, { color: theme.accentStrong }]}>
                    {probability > 0 ? `${probability}%` : ' '}
                  </Text>
                </View>
              );
            })}
          </ScrollView>
        ) : (
          <Text style={[styles.emptyHourly, { color: theme.muted }]}>Hourly details are unavailable for this day.</Text>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  backButton: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 3, marginBottom: 16 },
  backText: { fontSize: 12, fontWeight: '700' },
  summary: { minHeight: 116, borderRadius: 20, padding: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  conditionBlock: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: 10 },
  conditionText: { fontSize: 14, fontWeight: '600' },
  temperatureRange: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rangeItem: { alignItems: 'flex-end' },
  rangeLabel: { fontSize: 8, letterSpacing: 0.8, fontWeight: '700' },
  high: { fontSize: 31, fontWeight: '600' },
  low: { fontSize: 18, fontWeight: '500' },
  metrics: { flexDirection: 'row', flexWrap: 'wrap', gap: 9, marginBottom: 25 },
  hourlySection: { marginBottom: 27 },
  hourlyList: { gap: 8, paddingBottom: 2 },
  hourCard: { minWidth: 64, height: 108, borderRadius: 16, alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10 },
  hourText: { fontSize: 9, fontWeight: '600' },
  hourTemperature: { fontSize: 13, fontWeight: '700' },
  rainProbability: { fontSize: 8, height: 10 },
  emptyHourly: { fontSize: 12, paddingVertical: 18, textAlign: 'center' },
});
