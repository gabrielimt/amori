import { View, Text, Button, StyleSheet } from 'react-native';

export default function TaskDetailsScreen({ route, navigation }) {
  const { taskId, taskTitle } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detalhes da tarefa</Text>

      <Text style={styles.info}>ID: {taskId}</Text>

      <Text style={styles.taskTitle}>{taskTitle}</Text>

      <Text style={styles.description}>
        Aqui ficarão as informações e os critérios
        de conclusão desta tarefa.
      </Text>

      <Button
        title="Voltar para tarefas"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },

  info: {
    fontSize: 14,
    marginBottom: 8,
  },

  taskTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  description: {
    fontSize: 16,
    marginBottom: 24,
  },
});