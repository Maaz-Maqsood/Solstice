import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useWeatherTheme } from '../theme/WeatherTheme';
import SolsticeLogo from './SolsticeLogo';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  locating: boolean;
  onLocate: () => void;
  onSearch: () => void;
  onSettings: () => void;
};

export default function TopBar({ locating, onLocate, onSearch, onSettings }: Props) {
  const theme = useWeatherTheme();

  return (
    <View style={styles.row}>
      <View style={styles.brand}>
        <SolsticeLogo size={34} />
        <Text style={[styles.brandName, { color: theme.text }]}>SOLSTICE</Text>
      </View>
      <View style={styles.actions}>
        <Pressable accessibilityLabel="Use my current location" onPress={onLocate} style={[styles.button, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          {locating ? <ActivityIndicator size="small" color={theme.text} /> : <WeatherSymbol name="navigation" size={19} color={theme.text} />}
        </Pressable>
        <Pressable accessibilityLabel="Search for a city" onPress={onSearch} style={[styles.button, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <WeatherSymbol name="search" size={19} color={theme.text} />
        </Pressable>
        <Pressable accessibilityLabel="Open settings" onPress={onSettings} style={[styles.button, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <WeatherSymbol name="settings" size={19} color={theme.text} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandName: { fontSize: 12, fontWeight: '800', letterSpacing: 2.5 },
  actions: { flexDirection: 'row', gap: 9 },
  button: { width: 42, height: 42, borderRadius: 14, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});
