import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Line, Path } from "react-native-svg";
import type { TemperatureUnit, TimeFormat } from "../types/weather";
import { formatHour, formatTemperature } from "../utils/weather";
import { useWeatherTheme } from "../theme/WeatherTheme";

type Props = {
  temperatures: number[];
  times: string[];
  unit: TemperatureUnit;
  timeFormat: TimeFormat;
};

const CHART_WIDTH = 320;
const CHART_HEIGHT = 64;
const HORIZONTAL_PADDING = 12;
const TOP_PADDING = 8;
const PLOT_HEIGHT = 38;

export default function TemperatureTrendChart({
  temperatures,
  times,
  unit,
  timeFormat,
}: Props) {
  const theme = useWeatherTheme();
  if (temperatures.length < 2 || times.length < 2) return null;

  const minTemperature = Math.min(...temperatures);
  const maxTemperature = Math.max(...temperatures);
  const temperatureRange = Math.max(maxTemperature - minTemperature, 1);
  const plotWidth = CHART_WIDTH - HORIZONTAL_PADDING * 2;
  const points = temperatures.map((temperature, index) => ({
    x: HORIZONTAL_PADDING + (index / (temperatures.length - 1)) * plotWidth,
    y:
      TOP_PADDING +
      PLOT_HEIGHT -
      ((temperature - minTemperature) / temperatureRange) * PLOT_HEIGHT,
  }));
  const path = points
    .map((point, index) => `${index === 0 ? "M" : "L"}${point.x},${point.y}`)
    .join(" ");
  const lowLabel = formatTemperature(minTemperature, unit);
  const highLabel = formatTemperature(maxTemperature, unit);
  const accessibleLabel = `Temperature trend from ${formatHour(times[0], timeFormat)} to ${formatHour(times[times.length - 1], timeFormat)}. Low ${lowLabel} degrees, high ${highLabel} degrees.`;

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibleLabel}
      style={[
        styles.card,
        { backgroundColor: theme.surface, borderColor: theme.border },
      ]}
    >
      <View style={styles.header}>
        <Text style={[styles.eyebrow, { color: theme.muted }]}>
          NEXT 12 HOURS
        </Text>
        <View style={styles.range}>
          <Text style={[styles.low, { color: theme.muted }]}>
            LOW {lowLabel}°
          </Text>
          <Text style={[styles.high, { color: theme.accentStrong }]}>
            HIGH {highLabel}°
          </Text>
        </View>
      </View>
      <Svg
        width="100%"
        height={CHART_HEIGHT}
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        preserveAspectRatio="none"
      >
        <Line
          x1={HORIZONTAL_PADDING}
          y1={TOP_PADDING + PLOT_HEIGHT}
          x2={CHART_WIDTH - HORIZONTAL_PADDING}
          y2={TOP_PADDING + PLOT_HEIGHT}
          stroke={theme.border}
          strokeWidth={1}
        />
        <Path
          d={path}
          fill="none"
          stroke={theme.accentStrong}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {points.map((point, index) => (
          <Circle
            key={`${times[index]}-${index}`}
            cx={point.x}
            cy={point.y}
            r={index === 0 ? 3.5 : 2}
            fill={index === 0 ? theme.accent : theme.surface}
            stroke={theme.accentStrong}
            strokeWidth={1.5}
          />
        ))}
      </Svg>
      <View style={styles.times}>
        <Text style={[styles.time, { color: theme.subtle }]}>
          {formatHour(times[0], timeFormat)}
        </Text>
        <Text style={[styles.time, { color: theme.subtle }]}>
          {formatHour(times[times.length - 1], timeFormat)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 9,
    marginBottom: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  eyebrow: { fontSize: 8, letterSpacing: 1, fontWeight: "700" },
  range: { flexDirection: "row", gap: 10 },
  low: { fontSize: 8, fontWeight: "700", letterSpacing: 0.5 },
  high: { fontSize: 8, fontWeight: "700", letterSpacing: 0.5 },
  times: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: -2,
  },
  time: { fontSize: 9 },
});
