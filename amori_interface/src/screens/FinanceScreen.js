import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function FinanceScreen({ onOpenChat }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 24) + 12 }]}>
        <View style={styles.greetingRow}>
          <View>
            <Text style={styles.eyebrow}>SUAS FINANÇAS</Text>
            <Text style={styles.title}>Olá! 👋</Text>
            <Text style={styles.subtitle}>Cuide bem do seu dinheiro</Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Notificações" style={styles.notificationButton}>
            <Text style={styles.notificationIcon}>♧</Text>
            <View style={styles.notificationDot} />
          </Pressable>
        </View>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            accessibilityLabel="Pesquisar finanças"
            placeholder="Pesquisar..."
            placeholderTextColor="#888"
            style={styles.searchInput}
            returnKeyType="search"
          />
          <Text style={styles.filterIcon}>☷</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Atalhos</Text>
        </View>
        <View style={styles.shortcutRow}>
          <Pressable accessibilityRole="button" accessibilityLabel="Abrir Chat de finanças" onPress={onOpenChat} style={styles.shortcut}>
            <View style={styles.shortcutIconWrap}><Text style={styles.chatIcon}>✉</Text></View>
            <Text style={styles.shortcutLabel}>Chat</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 22,
    backgroundColor: '#f3f3f3',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  greetingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  eyebrow: { fontSize: 10, fontWeight: '700', letterSpacing: 1.3, color: '#666', marginBottom: 7 },
  title: { fontSize: 27, fontWeight: '700', color: '#111' },
  subtitle: { fontSize: 14, color: '#555', marginTop: 4 },
  notificationButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  notificationIcon: { color: '#111', fontSize: 23 },
  notificationDot: { position: 'absolute', right: 9, top: 8, width: 8, height: 8, borderRadius: 4, backgroundColor: '#111' },
  searchBox: { height: 52, borderRadius: 15, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14 },
  searchIcon: { fontSize: 25, color: '#111', width: 27, textAlign: 'center' },
  searchInput: { flex: 1, fontSize: 14, color: '#111', paddingVertical: 0, marginLeft: 6 },
  filterIcon: { fontSize: 22, color: '#111', paddingLeft: 10 },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 22 },
  sectionHeading: { marginBottom: 16 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#191919' },
  shortcutRow: { flexDirection: 'row' },
  shortcut: { width: 72, alignItems: 'center', gap: 8 },
  shortcutIconWrap: { width: 56, height: 56, borderRadius: 18, backgroundColor: '#f0f0f0', alignItems: 'center', justifyContent: 'center' },
  chatIcon: { color: '#111', fontSize: 24 },
  shortcutLabel: { color: '#111', fontSize: 13, fontWeight: '500' },
});
