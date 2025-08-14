import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const CHORES = [
  { id: '1', title: 'Take out the trash', completed: true },
  { id: '2', title: 'Do the dishes', completed: false },
  { id: '3', title: 'Walk the dog', completed: false },
  { id: '4', title: 'Clean your room', completed: true },
  { id: '5', title: 'Feed the cat', completed: false },
];

const ChoreItem = ({ title, completed }) => (
  <View style={styles.itemContainer}>
    <Text style={styles.itemTitle}>{title}</Text>
    <Text style={styles.itemStatus}>{completed ? '✅' : '⬜️'}</Text>
  </View>
);

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chore List</Text>
      <FlatList
        data={CHORES}
        renderItem={({ item }) => <ChoreItem title={item.title} completed={item.completed} />}
        keyExtractor={item => item.id}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  itemTitle: {
    fontSize: 18,
  },
  itemStatus: {
    fontSize: 24,
  },
});
