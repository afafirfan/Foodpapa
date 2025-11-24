import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Speech from 'expo-speech';

// Voice fallback for Expo Go compatibility
let Voice;
try {
  Voice = require('@react-native-voice/voice').default;
} catch (error) {
  Voice = {
    start: () => Promise.resolve(),
    stop: () => Promise.resolve(),
    destroy: () => Promise.resolve(),
    removeAllListeners: () => {},
    onSpeechStart: null,
    onSpeechEnd: null,
    onSpeechError: null,
    onSpeechResults: null,
  };
}

export default function VoiceTestScreen() {
  const [isListening, setIsListening] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (Voice.onSpeechStart !== undefined) {
      Voice.onSpeechStart = () => {
        setIsListening(true);
      };
      
      Voice.onSpeechEnd = () => {
        setIsListening(false);
      };
      
      Voice.onSpeechError = (error) => {
        setIsListening(false);
        Alert.alert('Voice Error', 'Please check microphone permissions');
      };
      
      Voice.onSpeechResults = (event) => {
        const text = event.value[0];
        setRecognizedText(text);
        Speech.speak(`You said: ${text}`, { language: 'en-US' });
      };

      return () => {
        Voice.destroy().then(Voice.removeAllListeners);
      };
    }
  }, []);

  const startListening = async () => {
    try {
      if (Voice.onSpeechStart === undefined) {
        // Expo Go fallback
        Alert.alert(
          'Voice Test (Demo)',
          'Voice recognition requires a development build. This is a demo.',
          [
            { text: 'Test "Hello World"', onPress: () => {
              setRecognizedText('Hello World');
              Speech.speak('You said: Hello World', { language: 'en-US' });
            }},
            { text: 'Test "Chicken Biryani"', onPress: () => {
              setRecognizedText('Chicken Biryani');
              Speech.speak('You said: Chicken Biryani', { language: 'en-US' });
            }},
            { text: 'Cancel', style: 'cancel' }
          ]
        );
        return;
      }
      
      setRecognizedText('');
      await Voice.start('en-US');
    } catch (error) {
      Alert.alert('Error', 'Failed to start voice recognition');
    }
  };

  const stopListening = async () => {
    try {
      await Voice.stop();
    } catch (error) {
      // Error stopping voice
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#a26dcb" />
        </TouchableOpacity>
        <Text style={styles.title}>Voice Test</Text>
      </View>

      <View style={styles.content}>
        <TouchableOpacity 
          style={[styles.voiceButton, isListening && styles.voiceButtonActive]} 
          onPress={isListening ? stopListening : startListening}
        >
          <Ionicons name={isListening ? "stop" : "mic"} size={60} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.status}>
          {isListening ? 'Listening...' : Voice.onSpeechStart === undefined ? 'Tap for demo (Expo Go)' : 'Tap to start voice recognition'}
        </Text>

        {recognizedText ? (
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>You said:</Text>
            <Text style={styles.resultText}>{recognizedText}</Text>
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#a26dcb',
    marginLeft: 20,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  voiceButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#a26dcb',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  voiceButtonActive: {
    backgroundColor: '#e74c3c',
  },
  status: {
    fontSize: 18,
    color: '#6c757d',
    textAlign: 'center',
    marginBottom: 30,
  },
  resultCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '100%',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  resultText: {
    fontSize: 18,
    color: '#a26dcb',
  },
});