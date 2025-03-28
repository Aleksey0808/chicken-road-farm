import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';
import { useTasks } from '../context/TaskProvider';
import TaskCard from '../components/TaskCard';
import { SafeAreaView } from 'react-native-safe-area-context';

const TasksScreen = () => {
  const fonts = useFont();
  const navigation = useNavigation();
  const { tasks } = useTasks();

  return (
    <ImageBackground source={require('../../assets/bg.png')} style={{flex: 1, }}>
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <Text style={[styles.title, { fontFamily: fonts.bold }]}>
          Daily tasks
        </Text>
      </View>

      {tasks.length > 0 ? (
        <FlatList
          data={tasks}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => <TaskCard task={item} />}
          contentContainerStyle={styles.list}
        />
      ) : (
        <Text style={[styles.emptyText, { fontFamily: fonts.regular }]}>
          Нет доступных заданий
        </Text>
      )}
    </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  title: {
    fontSize: 20,
    color: '#fff',
    flex: 1,
    textAlign: 'center',
  },
  list: {
    paddingVertical: 10,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default TasksScreen;