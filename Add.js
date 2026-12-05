import React, { useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { getModuleErrors, gradePoints, saveModules } from './Data';

export default function Add({ navigation, route }) {
  const { modules } = route.params;
  const [code, setCode] = useState('');
  const [credits, setCredits] = useState('');
  const [grade, setGrade] = useState('A');
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const moduleCode = code.trim().toUpperCase();
  const creditValue = Number(credits);
  const { codeError, creditsError } = getModuleErrors(modules, moduleCode, creditValue);

  async function addModule() {
    setSubmitted(true);
    if (codeError || creditsError) return;

    setSaving(true);
    try {
      await saveModules([...modules, { code: moduleCode, grade, credits: creditValue }]);
      if (navigation.isFocused()) navigation.goBack();
    } catch {
      Alert.alert('Could not add module', 'Please try again.');
    } finally {
      setSaving(false);
    }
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
        <Button title="Save Module" disabled={saving} onPress={addModule} />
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
