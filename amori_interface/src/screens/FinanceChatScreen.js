import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function FinanceChatScreen({ onBackToFinance }) {
  return (
    <View style={styles.container}>
      <Pressable accessibilityRole="button" onPress={onBackToFinance} style={styles.financeButton}>
        <Text style={styles.financeButtonLabel}>Finanças</Text>
      </Pressable>
      <View style={styles.chatContent}><Text style={styles.title}>Chat</Text></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  financeButton: { position: 'absolute', top: 16, alignSelf: 'center', paddingHorizontal: 18, paddingVertical: 10 },
  financeButtonLabel: { fontSize: 16, fontWeight: '600', color: '#111' },
  chatContent: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '700', color: '#111' },
});
