import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { Check, Clock3, Sparkles, Thermometer, X } from "lucide-react-native";
import type { MeasurementSystem, TimeFormat } from "../types/weather";
import { useSettings } from "../settings/SettingsContext";
import { useWeatherTheme } from "../theme/WeatherTheme";

type Props = {
  visible: boolean;
  onClose: () => void;
};

const measurementOptions: {
  value: MeasurementSystem;
  label: string;
  detail: string;
}[] = [
  { value: "metric", label: "Metric", detail: "°C · km/h" },
  { value: "imperial", label: "Imperial", detail: "°F · mph" },
];

const timeOptions: {
  value: TimeFormat;
  label: string;
  detail: string;
}[] = [
  { value: "12h", label: "12-hour", detail: "2:30 PM" },
  { value: "24h", label: "24-hour", detail: "14:30" },
];

export default function SettingsModal({ visible, onClose }: Props) {
  const theme = useWeatherTheme();
  const { settings, ready, error, updateSettings } = useSettings();

  return (
    <Modal
      animationType="slide"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityLabel="Close settings"
        />
        <View
          style={[
            styles.sheet,
            { backgroundColor: theme.background, borderColor: theme.border },
          ]}
        >
          <View style={[styles.handle, { backgroundColor: theme.border }]} />
          <View style={styles.header}>
            <View style={styles.headerCopy}>
              <View
                style={[
                  styles.headerIcon,
                  { backgroundColor: theme.accentSoft },
                ]}
              >
                <Sparkles
                  size={20}
                  color={theme.accentStrong}
                  strokeWidth={1.8}
                />
              </View>
              <View style={styles.headerText}>
                <Text style={[styles.eyebrow, { color: theme.accentStrong }]}>
                  YOUR EXPERIENCE
                </Text>
                <Text style={[styles.title, { color: theme.text }]}>
                  Settings
                </Text>
                <Text style={[styles.subtitle, { color: theme.muted }]}>
                  A forecast that feels like yours.
                </Text>
              </View>
            </View>
            <Pressable
              onPress={onClose}
              accessibilityLabel="Close settings"
              style={[styles.close, { backgroundColor: theme.control }]}
            >
              <X size={19} color={theme.text} strokeWidth={1.8} />
            </Pressable>
          </View>
          {!ready ? (
            <ActivityIndicator style={styles.loading} color={theme.accent} />
          ) : (
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.content}
            >
              <View style={styles.sectionHeader}>
                <View style={styles.sectionHeading}>
                  <Text style={[styles.sectionTitle, { color: theme.text }]}>
                    Measurement
                  </Text>
                  <Text style={[styles.sectionHint, { color: theme.muted }]}>
                    Temperature and wind speed
                  </Text>
                </View>
                <View
                  style={[
                    styles.sectionIcon,
                    { backgroundColor: theme.accentSoft },
                  ]}
                >
                  <Thermometer
                    size={19}
                    color={theme.accentStrong}
                    strokeWidth={1.8}
                  />
                </View>
              </View>
              <View style={styles.options}>
                {measurementOptions.map((option) => {
                  const selected = settings.measurementSystem === option.value;
                  return (
                    <Pressable
                      key={option.value}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: selected }}
                      onPress={() =>
                        updateSettings({ measurementSystem: option.value })
                      }
                      style={[
                        styles.option,
                        selected && styles.selectedOption,
                        {
                          backgroundColor: selected
                            ? theme.accentSoft
                            : theme.surface,
                          borderColor: selected ? theme.accent : theme.border,
                        },
                      ]}
                    >
                      <View style={styles.optionCopy}>
                        <Text
                          style={[
                            styles.optionTitle,
                            {
                              color: selected ? theme.accentStrong : theme.text,
                            },
                          ]}
                        >
                          {option.label}
                        </Text>
                        <Text
                          style={[styles.optionDetail, { color: theme.muted }]}
                        >
                          {option.detail}
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.selectionMark,
                          {
                            backgroundColor: selected
                              ? theme.accent
                              : theme.control,
                          },
                        ]}
                      >
                        {selected ? (
                          <Check
                            size={12}
                            color={theme.surface}
                            strokeWidth={3}
                          />
                        ) : null}
                      </View>
                    </Pressable>
                  );
                })}
              </View>

              <View style={[styles.sectionHeader, styles.spacedSection]}>
                <View style={styles.sectionHeading}>
                  <Text style={[styles.sectionTitle, { color: theme.text }]}>
                    Local time
                  </Text>
                  <Text style={[styles.sectionHint, { color: theme.muted }]}>
                    Choose how the clock is displayed
                  </Text>
                </View>
                <View
                  style={[
                    styles.sectionIcon,
                    { backgroundColor: theme.accentSoft },
                  ]}
                >
                  <Clock3
                    size={19}
                    color={theme.accentStrong}
                    strokeWidth={1.8}
                  />
                </View>
              </View>
              <View style={styles.options}>
                {timeOptions.map((option) => {
                  const selected = settings.timeFormat === option.value;
                  return (
                    <Pressable
                      key={option.value}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: selected }}
                      onPress={() =>
                        updateSettings({ timeFormat: option.value })
                      }
                      style={[
                        styles.option,
                        styles.timeOption,
                        selected && styles.selectedOption,
                        {
                          backgroundColor: selected
                            ? theme.accentSoft
                            : theme.surface,
                          borderColor: selected ? theme.accent : theme.border,
                        },
                      ]}
                    >
                      <View style={styles.optionCopy}>
                        <Text
                          style={[
                            styles.optionTitle,
                            {
                              color: selected ? theme.accentStrong : theme.text,
                            },
                          ]}
                        >
                          {option.label}
                        </Text>
                        <Text
                          style={[styles.optionDetail, { color: theme.muted }]}
                        >
                          {option.detail}
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.selectionMark,
                          {
                            backgroundColor: selected
                              ? theme.accent
                              : theme.control,
                          },
                        ]}
                      >
                        {selected ? (
                          <Check
                            size={12}
                            color={theme.surface}
                            strokeWidth={3}
                          />
                        ) : null}
                      </View>
                    </Pressable>
                  );
                })}
              </View>

              <View
                style={[
                  styles.toggleRow,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                ]}
              >
                <View
                  style={[
                    styles.toggleIcon,
                    { backgroundColor: theme.accentSoft },
                  ]}
                >
                  <Sparkles
                    size={18}
                    color={theme.accentStrong}
                    strokeWidth={1.8}
                  />
                </View>
                <View style={styles.toggleCopy}>
                  <Text style={[styles.optionTitle, { color: theme.text }]}>
                    Weather-responsive colours
                  </Text>
                  <Text style={[styles.optionDetail, { color: theme.muted }]}>
                    Let today&apos;s conditions set the mood
                  </Text>
                </View>
                <Switch
                  accessibilityLabel="Weather-responsive colours"
                  value={settings.weatherColors}
                  onValueChange={(weatherColors) =>
                    updateSettings({ weatherColors })
                  }
                  trackColor={{ false: theme.border, true: theme.accent }}
                  thumbColor={theme.surface}
                />
              </View>
              {error ? (
                <View
                  accessibilityRole="alert"
                  style={[
                    styles.errorBox,
                    {
                      backgroundColor: theme.dangerBackground,
                      borderColor: theme.dangerBorder,
                    },
                  ]}
                >
                  <Text style={[styles.error, { color: theme.dangerText }]}>
                    {error}
                  </Text>
                </View>
              ) : null}
              <Text style={[styles.footer, { color: theme.subtle }]}>
                Your preferences are saved on this device.
              </Text>
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(12,18,24,0.52)",
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderTopWidth: 1,
    paddingHorizontal: 24,
    paddingTop: 13,
    paddingBottom: 24,
    maxHeight: "88%",
    minHeight: 370,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 18,
  },
  handle: {
    width: 40,
    height: 5,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  headerCopy: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 13,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: { flex: 1 },
  eyebrow: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.4,
    marginBottom: 3,
  },
  title: { fontSize: 23, fontWeight: "800", letterSpacing: -0.5 },
  subtitle: { fontSize: 12, marginTop: 3 },
  close: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
  loading: { marginVertical: 28 },
  content: { paddingBottom: 8 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionHeading: { flex: 1 },
  sectionTitle: { fontSize: 15, fontWeight: "700" },
  sectionHint: { fontSize: 11, marginTop: 3 },
  sectionIcon: {
    width: 35,
    height: 35,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
  spacedSection: { marginTop: 25 },
  options: { flexDirection: "row", gap: 10 },
  option: {
    flex: 1,
    minHeight: 68,
    borderWidth: 1,
    borderRadius: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 13,
    paddingVertical: 11,
  },
  selectedOption: { borderWidth: 1.5 },
  timeOption: { minHeight: 66 },
  optionCopy: { flex: 1, paddingRight: 7 },
  selectionMark: {
    width: 19,
    height: 19,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  optionTitle: { fontSize: 12, fontWeight: "700" },
  optionDetail: { fontSize: 10, marginTop: 4 },
  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 17,
    paddingHorizontal: 13,
    paddingVertical: 13,
    marginTop: 24,
  },
  toggleIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  toggleCopy: { flex: 1, paddingRight: 8 },
  errorBox: {
    borderWidth: 1,
    borderRadius: 13,
    marginTop: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  error: { fontSize: 11 },
  footer: { fontSize: 10, textAlign: "center", marginTop: 19 },
});
