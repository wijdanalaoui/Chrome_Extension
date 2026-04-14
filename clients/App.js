import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert
} from 'react-native';

export default function App() {
  const [sourceText, setSourceText] = useState('');
  const [translation, setTranslation] = useState('');

  const translateText = async () => {
    if (!sourceText.trim()) {
      Alert.alert('Error', 'Please enter text');
      return;
    }

    try {
      const response = await fetch('http://localhost:8080/DFINAL/restapi/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `text=${encodeURIComponent(sourceText)}`
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Translation failed');
      }

      setTranslation(data.translation);
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Darija Translator</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter English text"
        value={sourceText}
        onChangeText={setSourceText}
      />

      <Button title="Translate" onPress={translateText} />

      <View style={styles.resultBox}>
        <Text style={styles.resultLabel}>Translation:</Text>
        <Text style={styles.resultText}>{translation}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 10,
    marginBottom: 20,
    borderRadius: 8,
  },
  resultBox: {
    marginTop: 20,
    padding: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
  },
  resultLabel: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  resultText: {
    fontSize: 18,
  },
});