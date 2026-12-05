import React, { useCallback, useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { calculateGPA, loadModules } from './Data';

export default function Home({ navigation }) {
  const [modules, setModules] = useState(null);

  useFocusEffect(useCallback(() => {
    let active = true;

    async function refreshModules() {
      try {
        const savedModules = await loadModules();
        if (active) setModules(savedModules);
      } catch {
        if (active) {
          Alert.alert('Could not load modules', 'Try reading your saved modules again.', [
            { text: 'Retry', onPress: refreshModules },
          ]);
        }
      }
    }

    setModules(null);//mark the list as loading before I start a fresh read.
    refreshModules();
    return () => { active = false; };//When Home loses focus, I mark this visit as inactive
    // so a late response cannot update it.
  }, []));

  function showGPA() {
    const { gpa, totalCredits } = calculateGPA(modules);
    if (gpa === null) {
      Alert.alert('No modules yet', 'Add a module to calculate your GPA.');
      return;
    }
    Alert.alert('Overall GPA: ' + gpa, 'Total credits: ' + totalCredits);
  }

  function renderItem({ item, index }) {
    return (
      <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('Edit', { modules, index })}>
        <View>
          <Text style={styles.code}>{item.code}</Text>
          <Text>{item.credits} credits</Text>
        </View>
        <Text style={styles.grade}>{item.grade}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.actions}>
        <Button title="Add Module" disabled={modules === null}
          onPress={() => navigation.navigate('Add', { modules })} />
        <Button title="Calculate GPA" disabled={modules === null} onPress={showGPA} />
      </View>
      <Text style={styles.heading}>My modules</Text>
      <FlatList
        data={modules}
        keyExtractor={item => item.code}
        renderItem={renderItem}
        ListEmptyComponent={<Text>{modules === null ? 'Loading modules…' : 'No modules yet. Add your first module above.'}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white', padding: 16 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  heading: { fontSize: 22, fontWeight: 'bold', marginTop: 24, marginBottom: 8 },
  row: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingVertical: 16, borderBottomWidth: 1, borderColor: '#d5dce0',
  },
  code: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  grade: { fontSize: 20, fontWeight: 'bold', color: '#21624d' },
});
