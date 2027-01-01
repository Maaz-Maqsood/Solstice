import { StyleSheet, Text, View } from 'react-native';
import { useWeatherTheme } from '../theme/WeatherTheme';

type Props = {
  children: string;
  trailing?: string;
};

export default function SectionTitle({ children, trailing }: Props) {
  const theme = useWeatherTheme();

  return (
    <View style={styles.row}>
      <Text style={[styles.title, { color: theme.text }]}>{children}</Text>
      {trailing ? <Text style={[styles.trailing, { color: theme.muted }]}>{trailing}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13 },
  title: { fontSize: 20, fontWeight: '700', letterSpacing: -0.4 },
  trailing: { fontSize: 10, letterSpacing: 1.2, fontWeight: '700' },
});
