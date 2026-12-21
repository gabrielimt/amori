import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomeScreen from '../screens/HomeScreen';
import TasksScreen from '../screens/TasksScreen';
import FinanceScreen from '../screens/FinanceScreen';
import FinanceChatScreen from '../screens/FinanceChatScreen';
import CalendarScreen from '../screens/CalendarScreen';
import ProfileScreen from '../screens/ProfileScreen';

const screens = [
  { name: 'Home', icon: '⌂', component: HomeScreen },
  { name: 'Tarefas', icon: '✓', component: TasksScreen },
  { name: 'Finanças', icon: '$', component: FinanceScreen },
  { name: 'Calendário', icon: '▦', component: CalendarScreen },
  { name: 'Perfil', icon: '○', component: ProfileScreen },
];

export default function AppNavigator() {
  const [activeScreen, setActiveScreen] = useState('Home');
  const insets = useSafeAreaInsets();
  const ActiveScreen = activeScreen === 'FinanceChat'
    ? FinanceChatScreen
    : screens.find((screen) => screen.name === activeScreen).component;

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <ActiveScreen
          onOpenChat={() => setActiveScreen('FinanceChat')}
          onBackToFinance={() => setActiveScreen('Finanças')}
        />
      </View>

      <View style={[styles.tabBar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
        {screens.map((screen) => {
          const active = activeScreen === screen.name || (activeScreen === 'FinanceChat' && screen.name === 'Finanças');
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
  content: { flex: 1 },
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
