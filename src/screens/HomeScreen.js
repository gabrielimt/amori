import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo ao Amori! ❤️</Text>

      <Text style={styles.subtitle}>
        Organizando nossa casa, juntos.
      </Text>

      <Button
        title="Ver tarefas"
        onPress={() => navigation.navigate('Tasks')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 16,
    marginBottom: 24,
  },
});