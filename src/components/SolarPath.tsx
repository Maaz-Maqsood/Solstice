import { Animated, Easing, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useEffect, useState } from 'react';
import useReducedMotion from '../hooks/useReducedMotion';
import { useSettings } from '../settings/SettingsContext';
import { useWeatherTheme } from '../theme/WeatherTheme';
import type { Forecast } from '../types/weather';
import { formatCityTime, formatDuration, formatLocalTime } from '../utils/weather';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  forecast: Forecast;
  dayIndex: number;
};

const VIEWBOX_WIDTH = 320;
const VIEWBOX_HEIGHT = 230;
const ARC_CENTER_X = 160;
const ARC_BASELINE_Y = 116;
const ARC_RADIUS_X = 140;
const ARC_RADIUS_Y = 78;
const MARKER_SIZE = 36;

function readClockMinutes(value: string) {
  const match = value.match(/T(\d{2}):(\d{2})/);
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

function getLocalMinutes(timezone: string, date: Date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const hour = Number(parts.find((part) => part.type === 'hour')?.value);
  const minute = Number(parts.find((part) => part.type === 'minute')?.value);
  return hour * 60 + minute;
}

function getArcPosition(progress: number, isDay: boolean) {
  const angle = (isDay ? 1 - progress : progress) * Math.PI;
  return {
    x: ARC_CENTER_X + ARC_RADIUS_X * Math.cos(angle),
    y: ARC_BASELINE_Y + (isDay ? -1 : 1) * ARC_RADIUS_Y * Math.sin(angle),
  };
}

export default function SolarPath({ forecast, dayIndex }: Props) {
  const theme = useWeatherTheme();
  const { settings } = useSettings();
  const { width } = useWindowDimensions();
  const reducedMotion = useReducedMotion();
  const [now, setNow] = useState(() => new Date());
  const sunrise = forecast.daily.sunrise[dayIndex];
  const sunset = forecast.daily.sunset[dayIndex];
  const sunriseMinutes = readClockMinutes(sunrise);
  const sunsetMinutes = readClockMinutes(sunset);
  const localMinutes = getLocalMinutes(forecast.timezone, now);
  const daylightMinutes = sunriseMinutes !== null && sunsetMinutes !== null
    ? Math.max(sunsetMinutes - sunriseMinutes, 0)
    : 0;
  const nightMinutes = 1440 - daylightMinutes;
  const isSunUp = sunriseMinutes !== null
    && sunsetMinutes !== null
    && daylightMinutes > 0
    && localMinutes >= sunriseMinutes
    && localMinutes < sunsetMinutes;
  const progress = isSunUp && sunriseMinutes !== null && sunsetMinutes !== null
    ? (localMinutes - sunriseMinutes) / daylightMinutes
    : sunriseMinutes !== null && sunsetMinutes !== null && nightMinutes > 0
      ? ((localMinutes - sunsetMinutes + 1440) % 1440) / nightMinutes
      : 0.5;
  const point = getArcPosition(progress, isSunUp);
  const chartWidth = Math.max(260, Math.min(width - 76, 588));
  const chartHeight = chartWidth * VIEWBOX_HEIGHT / VIEWBOX_WIDTH;
  const [markerX] = useState(() => new Animated.Value(point.x * chartWidth / VIEWBOX_WIDTH));
  const [markerY] = useState(() => new Animated.Value(point.y * chartHeight / VIEWBOX_HEIGHT));
  const markerIcon = isSunUp ? 'sun' : 'moon';
  const positionLabel = isSunUp ? 'Sun above the horizon' : 'Moon above the horizon';
  const clockLabel = formatCityTime(forecast.timezone, settings.timeFormat, now);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const nextX = point.x * chartWidth / VIEWBOX_WIDTH;
    const nextY = point.y * chartHeight / VIEWBOX_HEIGHT;
    if (reducedMotion) {
      markerX.setValue(nextX);
      markerY.setValue(nextY);
      return undefined;
    }

    const movement = Animated.parallel([
      Animated.timing(markerX, {
        toValue: nextX,
        duration: 900,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: false,
      }),
      Animated.timing(markerY, {
        toValue: nextY,
        duration: 900,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: false,
      }),
    ]);
    movement.start();
    return () => movement.stop();
  }, [chartHeight, chartWidth, markerX, markerY, point.x, point.y, reducedMotion]);

  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <View style={styles.heading}>
        <View>
          <Text style={[styles.title, { color: theme.text }]}>Sun & moon path</Text>
          <Text style={[styles.subtitle, { color: theme.muted }]}>{positionLabel}</Text>
        </View>
        <View style={[styles.clockBadge, { backgroundColor: theme.accentSoft }]}>
          <View style={[styles.liveDot, { backgroundColor: theme.accentStrong }]} />
          <Text style={[styles.clockText, { color: theme.accentStrong }]}>{clockLabel}</Text>
        </View>
      </View>

      <View
        accessible
        accessibilityLabel={`${positionLabel} at ${clockLabel} local time. Sunrise ${formatLocalTime(sunrise, settings.timeFormat)}, sunset ${formatLocalTime(sunset, settings.timeFormat)}.`}
        style={[styles.chart, { width: chartWidth, height: chartHeight }]}
      >
        <Svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
          preserveAspectRatio="none"
        >
          <Path
            d={`M ${ARC_CENTER_X - ARC_RADIUS_X} ${ARC_BASELINE_Y} A ${ARC_RADIUS_X} ${ARC_RADIUS_Y} 0 0 1 ${ARC_CENTER_X + ARC_RADIUS_X} ${ARC_BASELINE_Y}`}
            fill="none"
            stroke={theme.accent}
            strokeOpacity={0.28}
            strokeWidth={2}
          />
          <Path
            d={`M ${ARC_CENTER_X + ARC_RADIUS_X} ${ARC_BASELINE_Y} A ${ARC_RADIUS_X} ${ARC_RADIUS_Y} 0 0 1 ${ARC_CENTER_X - ARC_RADIUS_X} ${ARC_BASELINE_Y}`}
            fill="none"
            stroke={theme.accent}
            strokeOpacity={0.17}
            strokeWidth={2}
            strokeDasharray="4 6"
          />
          <Path
            d={`M ${ARC_CENTER_X - ARC_RADIUS_X} ${ARC_BASELINE_Y} H ${ARC_CENTER_X + ARC_RADIUS_X}`}
            fill="none"
            stroke={theme.divider}
            strokeWidth={1}
          />
          <Circle
            cx={ARC_CENTER_X - ARC_RADIUS_X}
            cy={ARC_BASELINE_Y}
            r={3}
            fill={theme.accentStrong}
          />
          <Circle
            cx={ARC_CENTER_X + ARC_RADIUS_X}
            cy={ARC_BASELINE_Y}
            r={3}
            fill={theme.accentStrong}
          />
        </Svg>

        <Animated.View
          pointerEvents="none"
          style={[
            styles.marker,
            {
              left: markerX,
              top: markerY,
              marginLeft: -MARKER_SIZE / 2,
              marginTop: -MARKER_SIZE / 2,
              backgroundColor: theme.accentSoft,
              borderColor: theme.border,
            },
          ]}
        >
          <WeatherSymbol name={markerIcon} size={21} color={theme.accentStrong} />
        </Animated.View>

        <View pointerEvents="none" style={[styles.endpoint, styles.sunriseEndpoint]}>
          <Text style={[styles.endpointLabel, { color: theme.muted }]}>SUNRISE</Text>
          <Text style={[styles.endpointTime, { color: theme.text }]}>{formatLocalTime(sunrise, settings.timeFormat)}</Text>
        </View>
        <View pointerEvents="none" style={[styles.endpoint, styles.sunsetEndpoint]}>
          <Text style={[styles.endpointLabel, { color: theme.muted }]}>SUNSET</Text>
          <Text style={[styles.endpointTime, { color: theme.text }]}>{formatLocalTime(sunset, settings.timeFormat)}</Text>
        </View>
        <Text pointerEvents="none" style={[styles.daylight, { color: theme.muted }]}>
          {formatDuration(forecast.daily.daylight_duration[dayIndex])} daylight
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: 20, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 4, marginBottom: 18, overflow: 'hidden' },
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 4 },
  title: { fontSize: 15, fontWeight: '700', letterSpacing: -0.2 },
  subtitle: { fontSize: 10, marginTop: 3 },
  clockBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 9, paddingVertical: 6, borderRadius: 11 },
  liveDot: { width: 6, height: 6, borderRadius: 3 },
  clockText: { fontSize: 10, fontWeight: '700', fontVariant: ['tabular-nums'] },
  chart: { alignSelf: 'center', position: 'relative' },
  marker: { position: 'absolute', width: MARKER_SIZE, height: MARKER_SIZE, borderRadius: MARKER_SIZE / 2, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  endpoint: { position: 'absolute', top: '53%', alignItems: 'center' },
  sunriseEndpoint: { left: 0 },
  sunsetEndpoint: { right: 0 },
  endpointLabel: { fontSize: 7, fontWeight: '700', letterSpacing: 0.7 },
  endpointTime: { fontSize: 10, fontWeight: '700', marginTop: 2, fontVariant: ['tabular-nums'] },
  daylight: { position: 'absolute', alignSelf: 'center', bottom: 0, fontSize: 9, fontWeight: '600' },
});
