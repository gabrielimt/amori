import { View, Text, Button, StyleSheet } from 'react-native';

const tasks = [
  { id: 1, title: 'Lavar a louça' },
  { id: 2, title: 'Organizar a sala' },
  { id: 3, title: 'Lavar as roupas' },
];

export default function TasksScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nossas tarefas</Text>

      {tasks.map((task) => (
        <View key={task.id} style={styles.task}>
          <Text style={styles.taskTitle}>{task.title}</Text>

          <Button
            title="Ver detalhes"
            onPress={() =>
              navigation.navigate('TaskDetails', {
                taskId: task.id,
                taskTitle: task.title,
              })
            }
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },

  task: {
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },

  taskTitle: {
    fontSize: 16,
    marginBottom: 12,
  },
});