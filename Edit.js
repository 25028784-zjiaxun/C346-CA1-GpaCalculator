import React, { useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { calculateGPA, getModuleErrors, gradePoints, saveModules } from './Data';

export default function Edit({ navigation, route }) {
  const { modules, index } = route.params;
  const item = modules[index];
  const [code, setCode] = useState(() => item.code);
  const [credits, setCredits] = useState(() => String(item.credits));
  const [grade, setGrade] = useState(() => item.grade);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const moduleCode = code.trim().toUpperCase();
  const creditValue = Number(credits);
  const { codeError, creditsError } = getModuleErrors(modules, moduleCode, creditValue, index);

  async function saveChanges(nextModules) {
    setSaving(true);
    try {
      await saveModules(nextModules);
      if (navigation.isFocused()) navigation.goBack();
    } catch {
      Alert.alert('Could not save changes', 'Please try again.');
    } finally {
      setSaving(false);
    }
  }

  function saveModule() {
    setSubmitted(true);
    if (codeError || creditsError) return;

    const nextModules = [...modules];
    nextModules[index] = { code: moduleCode, grade, credits: creditValue };
    return saveChanges(nextModules);
  }

  function previewGrade() {
    const trial = [...modules];
    trial[index] = { ...item, grade };
    const current = calculateGPA(modules).gpa;
    const predicted = calculateGPA(trial).gpa;
    Alert.alert('What if ' + item.code + ' gets ' + grade + '?',
      'Current GPA: ' + current + '\nPredicted GPA: ' + predicted);
  }

  function deleteModule() {
    Alert.alert('Delete ' + item.code + '?', '', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive',
        onPress: () => saveChanges(modules.filter((_, i) => i !== index)) },
    ]);
  }

  return (
    <ScrollView contentContainerStyle={styles.form}>
      <Text style={styles.label}>Module code</Text>
      <TextInput style={styles.input} value={code} onChangeText={setCode}
        autoCapitalize="characters" autoCorrect={false} placeholder="e.g. C346" />
      {submitted && codeError ? <Text style={styles.error}>{codeError}</Text> : null}

      <Text style={styles.label}>Credits</Text>
      <TextInput style={styles.input} value={credits} onChangeText={setCredits}
        keyboardType="decimal-pad" placeholder="e.g. 4" />
      {submitted && creditsError ? <Text style={styles.error}>{creditsError}</Text> : null}

      <Text style={styles.label}>Grade</Text>
      <Picker selectedValue={grade} onValueChange={setGrade}>
        {Object.keys(gradePoints).map(letter => (
          <Picker.Item key={letter} label={letter} value={letter} />
        ))}
      </Picker>

      <View style={styles.actions}>
        <Button title="Save Module" disabled={saving} onPress={saveModule} />
        <Button title="Preview grade change" disabled={saving} onPress={previewGrade} />
        <Button title="Delete Module" disabled={saving} color="#9b3636" onPress={deleteModule} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  form: { flexGrow: 1, padding: 16, paddingBottom: 48, backgroundColor: 'white' },
  label: { fontSize: 16, fontWeight: 'bold', marginTop: 12, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#89949b', borderRadius: 5, padding: 10 },
  error: { marginTop: 4, color: '#9b3636' },
  actions: { gap: 12, marginTop: 16 },
});

