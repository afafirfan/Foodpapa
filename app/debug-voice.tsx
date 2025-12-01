import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Speech from 'expo-speech';

export default function DebugVoiceScreen() {
  const [testResults, setTestResults] = useState([]);
  const router = useRouter();

  const addLog = (message) => {
    setTestResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  const testTextToSpeech = () => {
    addLog('🔊 Testing Text-to-Speech...');
    try {
      Speech.speak('Hello! This is a text to speech test.', {
        language: 'en-US',
        pitch: 1.0,
        rate: 0.8
      });
      addLog('✅ Text-to-Speech works!');
    } catch (error) {
      addLog(`❌ Text-to-Speech failed: ${error.message}`);
    }
  };

  const testAlert = () => {
    addLog('📱 Testing Alert...');
    Alert.alert(
      '🎤 Test Alert',
      'This is a test alert to check if alerts work properly.',
      [
        { text: 'Option 1', onPress: () => addLog('✅ Alert Option 1 selected') },
        { text: 'Option 2', onPress: () => addLog('✅ Alert Option 2 selected') },
        { text: 'Cancel', style: 'cancel', onPress: () => addLog('❌ Alert cancelled') }
      ],
      { 
        cancelable: true, 
        onDismiss: () => addLog('📱 Alert dismissed') 
      }
    );
  };

  const testVoiceModule = () => {
    addLog('🎤 Testing Voice Module...');
    addLog('⚠️ Voice module disabled in Expo Go');
    addLog('✅ Demo mode available');
    addLog('🔍 Voice recognition: Not available in Expo Go');
    addLog('🔍 Use development build for real voice features');
  };

  const testFullFlow = () => {
    addLog('🚀 Testing Full Voice Flow...');
    
    // Test TTS first
    try {
      Speech.speak('Starting voice order test. Choose from the options.');
      addLog('✅ TTS: Success');
    } catch (error) {
      addLog(`❌ TTS: ${error.message}`);
    }

    // Test Alert
    setTimeout(() => {
      Alert.alert(
        '🎤 Voice Order Test',
        'Choose what you want to order:',
        [
          { text: '🍛 Test Biryani', onPress: () => {
            addLog('✅ User selected: Test Biryani');
            Speech.speak('Test Biryani selected. Tap confirm to place order.');
            
            setTimeout(() => {
              Alert.alert(
                '✅ Order Confirmation',
                'Test Biryani for Rs.400\nTotal: Rs.450',
                [
                  { text: '❌ Cancel', onPress: () => addLog('❌ Order cancelled') },
                  { text: '✅ Confirm', onPress: () => {
                    addLog('✅ Order confirmed!');
                    Speech.speak('Order confirmed! Test successful.');
                  }}
                ]
              );
            }, 1000);
          }},
          { text: 'Cancel', style: 'cancel', onPress: () => addLog('❌ Test cancelled') }
        ]
      );
    }, 1000);
  };

  const clearLogs = () => {
    setTestResults([]);
    addLog('🧹 Logs cleared');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#a26dcb" />
        </TouchableOpacity>
        <Text style={styles.title}>Voice Debug</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.testButton} onPress={testTextToSpeech}>
          <Text style={styles.buttonText}>🔊 Test TTS</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.testButton} onPress={testAlert}>
          <Text style={styles.buttonText}>📱 Test Alert</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.testButton} onPress={testVoiceModule}>
          <Text style={styles.buttonText}>🎤 Test Voice Module</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.testButton, styles.primaryButton]} onPress={testFullFlow}>
          <Text style={[styles.buttonText, styles.primaryText]}>🚀 Test Full Flow</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.clearButton} onPress={clearLogs}>
          <Text style={styles.clearText}>🧹 Clear Logs</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.logContainer}>
        <Text style={styles.logTitle}>Test Results:</Text>
        {testResults.map((result, index) => (
          <Text key={index} style={styles.logText}>{result}</Text>
        ))}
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
  buttonContainer: {
    padding: 20,
    gap: 12,
  },
  testButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#a26dcb',
  },
  primaryButton: {
    backgroundColor: '#a26dcb',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#a26dcb',
    textAlign: 'center',
  },
  primaryText: {
    color: '#fff',
  },
  clearButton: {
    backgroundColor: '#e74c3c',
    borderRadius: 12,
    padding: 12,
  },
  clearText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  logContainer: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 12,
    padding: 16,
  },
  logTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  logText: {
    fontSize: 12,
    color: '#6c757d',
    marginBottom: 4,
    fontFamily: 'monospace',
  },
});