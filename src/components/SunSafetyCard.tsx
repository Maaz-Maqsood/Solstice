import { StyleSheet, Text, View } from "react-native";
import type { Forecast } from "../types/weather";
import { useWeatherTheme } from "../theme/WeatherTheme";
import { getUVGuidance, type UVRiskLevel } from "../utils/weather";
import WeatherSymbol from "./WeatherSymbol";

type Props = {
  forecast: Forecast | null;
};

const lightRiskColors: Record<UVRiskLevel, string> = {
  low: "#367C52",
  moderate: "#8A6A0A",
  high: "#B15418",
  veryHigh: "#B13E32",
  extreme: "#7145A0",
};

const darkRiskColors: Record<UVRiskLevel, string> = {
  low: "#7BCB9A",
  moderate: "#F0D078",
  high: "#FFA46C",
  veryHigh: "#FF9C91",
  extreme: "#D5A8F1",
};

export default function SunSafetyCard({ forecast }: Props) {
  const theme = useWeatherTheme();
  if (!forecast) return null;

  const currentUV = forecast.current.uv_index;
  const peakUV = forecast.daily.uv_index_max[0];
  const currentGuidance = getUVGuidance(currentUV);
  const peakGuidance = getUVGuidance(peakUV);
  const riskColor = (theme.isDark ? darkRiskColors : lightRiskColors)[
    peakGuidance.level
  ];
  const progress = `${Math.min(Math.max(peakUV / 11, 0), 1) * 100}%`;

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.surface, borderColor: theme.border },
      ]}
    >
      <View style={styles.header}>
        <View style={[styles.icon, { backgroundColor: theme.accentSoft }]}>
          <WeatherSymbol
            name="sun"
            size={21}
            color={theme.accentStrong}
            strokeWidth={1.8}
          />
        </View>
        <View style={styles.heading}>
          <Text style={[styles.eyebrow, { color: theme.muted }]}>
            SUN SAFETY
          </Text>
          <Text style={[styles.title, { color: theme.text }]}>UV outlook</Text>
        </View>
        <View style={styles.peak}>
          <Text style={[styles.value, { color: riskColor }]}>
            {peakUV.toFixed(1)}
          </Text>
          <Text style={[styles.peakLabel, { color: theme.muted }]}>
            TODAY&apos;S PEAK
          </Text>
        </View>
      </View>

      <View
        accessibilityRole="progressbar"
        accessibilityLabel={`Today's peak UV index: ${peakUV.toFixed(1)}, ${peakGuidance.label}`}
        accessibilityValue={{ min: 0, max: 11, now: Math.min(peakUV, 11) }}
        style={[styles.track, { backgroundColor: theme.raisedSurface }]}
      >
        <View
          style={[
            styles.progress,
            { width: progress, backgroundColor: riskColor },
          ]}
        />
      </View>

      <View style={styles.guidance}>
        <Text style={[styles.level, { color: riskColor }]}>
          {peakGuidance.label}
        </Text>
        <Text style={[styles.current, { color: theme.muted }]}>
          Now {currentUV.toFixed(1)} · {currentGuidance.label}
        </Text>
      </View>
      <Text style={[styles.advice, { color: theme.text }]}>
        {peakGuidance.advice}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 19,
    padding: 16,
    marginBottom: 27,
  },
  header: { flexDirection: "row", alignItems: "center" },
  icon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  heading: { flex: 1 },
  eyebrow: { fontSize: 8, letterSpacing: 1.2, fontWeight: "700" },
  title: { fontSize: 14, fontWeight: "700", marginTop: 3 },
  peak: { alignItems: "flex-end", marginLeft: 8 },
  value: { fontSize: 22, lineHeight: 25, fontWeight: "800" },
  peakLabel: {
    fontSize: 7,
    letterSpacing: 0.9,
    fontWeight: "700",
    marginTop: 2,
  },
  track: { height: 5, borderRadius: 3, overflow: "hidden", marginTop: 15 },
  progress: { height: "100%", borderRadius: 3 },
  guidance: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
  },
  level: { fontSize: 11, fontWeight: "800" },
  current: { fontSize: 10 },
  advice: { fontSize: 11, lineHeight: 16, marginTop: 8 },
});
