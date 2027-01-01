import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { IconName } from '../types/weather';
import { useWeatherTheme } from '../theme/WeatherTheme';
import WeatherSymbol from './WeatherSymbol';

export type PageName = 'today' | 'forecast' | 'air' | 'saved';

type Props = {
  activePage: PageName;
  onChange: (page: PageName) => void;
};

const tabs: { name: PageName; label: string; icon: IconName }[] = [
  { name: 'today', label: 'Today', icon: 'sun' },
  { name: 'forecast', label: 'Forecast', icon: 'cloudSun' },
  { name: 'air', label: 'Air', icon: 'wind' },
  { name: 'saved', label: 'Saved', icon: 'star' },
];

export default function PageTabBar({ activePage, onChange }: Props) {
  const theme = useWeatherTheme();

  return (
    <View style={[styles.container, { borderTopColor: theme.border, backgroundColor: theme.raisedSurface }]}>
      <View style={styles.tabs}>
        {tabs.map((tab) => {
          const active = activePage === tab.name;
          return (
            <Pressable
              key={tab.name}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              onPress={() => onChange(tab.name)}
              style={({ pressed }) => [
                styles.tab,
                active && { backgroundColor: theme.accentSoft },
                { opacity: pressed ? 0.72 : 1 },
              ]}
            >
              <WeatherSymbol name={tab.icon} size={19} color={active ? theme.accentStrong : theme.subtle} />
              <Text style={[styles.label, { color: active ? theme.accentStrong : theme.subtle }]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { borderTopWidth: 1 },
  tabs: { width: '100%', maxWidth: 620, alignSelf: 'center', flexDirection: 'row', paddingHorizontal: 10, paddingTop: 8, paddingBottom: 8 },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 48, marginHorizontal: 4, borderRadius: 15, gap: 3 },
  label: { fontSize: 11, fontWeight: '700' },
});
