import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const screens = [
  { name: 'Home', icon: '⌂' },
  { name: 'Tarefas', icon: '✓' },
  { name: 'Finanças', icon: '$' },
  { name: 'Calendário', icon: '▦' },
  { name: 'Perfil', icon: '○' },
];

export default function AppNavigator() {
  const [activeScreen, setActiveScreen] = useState('Home');
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{activeScreen}</Text>
      </View>

      <View style={[styles.tabBar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
        {screens.map((screen) => {
          const active = activeScreen === screen.name;
          return (
            <Pressable
              key={screen.name}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={screen.name}
              onPress={() => setActiveScreen(screen.name)}
              style={styles.tab}
            >
              <Text style={[styles.icon, active && styles.active]}>{screen.icon}</Text>
              <Text style={[styles.label, active && styles.active]}>{screen.name}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '700', color: '#29252a' },
  tabBar: {
    flexDirection: 'row',
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#e8e3e7',
    backgroundColor: '#fff',
  },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 },
  icon: { fontSize: 22, color: '#928b91' },
  label: { fontSize: 11, color: '#928b91' },
  active: { color: '#a34f72' },
});
