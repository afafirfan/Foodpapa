import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';

interface SpeakButtonProps {
  text: string;
  size?: number;
  color?: string;
}

export const SpeakButton: React.FC<SpeakButtonProps> = ({ text, size = 16, color = '#a26dcb' }) => {
  const speak = () => {
    Speech.speak(text, { language: 'en' });
  };

  return (
    <TouchableOpacity onPress={speak} style={{ marginLeft: 6 }}>
      <Ionicons name="mic" size={size} color={color} />
    </TouchableOpacity>
  );
};
