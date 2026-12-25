import { StyleSheet, Text, View } from "react-native";
import type { Forecast } from "../types/weather";
import { useSettings } from "../settings/SettingsContext";
import { useWeatherTheme } from "../theme/WeatherTheme";
import { formatHour, getDriestDaylightWindow } from "../utils/weather";
import WeatherSymbol from "./WeatherSymbol";

type Props = {
  forecast: Forecast | null;
};

export default function OutdoorWindowCard({ forecast }: Props) {
  const theme = useWeatherTheme();
  const { settings } = useSettings();
  if (!forecast) return null;

  const window = getDriestDaylightWindow(forecast);
  const advice = window
    ? window.rainChance < 20
      ? "Low rain chance for outdoor plans."
      : window.rainChance < 50
        ? "Some showers possible; check again before heading out."
        : "Rain may interrupt plans; consider an indoor backup."
    : "No two-hour daylight window is forecast in the next 24 hours.";

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.accentSoft, borderColor: theme.border },
      ]}
    >
      <View style={[styles.icon, { backgroundColor: theme.surface }]}>
        <WeatherSymbol
          name="sunrise"
          size={21}
          color={theme.accentStrong}
          strokeWidth={1.8}
        />
      </View>
      <View style={styles.copy}>
        <Text style={[styles.eyebrow, { color: theme.accentStrong }]}>
          OUTDOOR PLANNER
        </Text>
        {window ? (
          <>
            <Text style={[styles.title, { color: theme.text }]}>
              Driest daylight window
            </Text>
            <Text style={[styles.detail, { color: theme.muted }]}>
              {formatHour(window.start, settings.timeFormat)}–
              {formatHour(window.end, settings.timeFormat)} · up to{" "}
              {window.rainChance}% rain chance
            </Text>
          </>
        ) : (
          <Text style={[styles.title, { color: theme.text }]}>{advice}</Text>
        )}
        {window ? (
          <Text style={[styles.advice, { color: theme.muted }]}>{advice}</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 15,
    paddingVertical: 14,
    marginBottom: 27,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  copy: { flex: 1 },
  eyebrow: {
    fontSize: 8,
    letterSpacing: 1.1,
    fontWeight: "700",
    marginBottom: 3,
  },
  title: { fontSize: 13, fontWeight: "700" },
  detail: { fontSize: 10, marginTop: 3 },
  advice: { fontSize: 10, marginTop: 3 },
});
