import * as Speech from 'expo-speech';

let Voice: any = null;
let isVoiceAvailable = false;

try {
  Voice = require('@react-native-voice/voice').default;
  isVoiceAvailable = true;
} catch (error) {
  isVoiceAvailable = false;
}

export const voiceService = {
  isAvailable: () => isVoiceAvailable,

  speak: (text: string) => {
    Speech.speak(text, {
      language: 'en-US',
      pitch: 1.0,
      rate: 0.8,
    });
  },

  stopSpeaking: () => {
    Speech.stop();
  },

  startListening: async (onResult: (text: string) => void, onError: (error: any) => void) => {
    if (!isVoiceAvailable || !Voice) {
      throw new Error('Voice recognition not available');
    }

    try {
      Voice.onSpeechResults = (event: any) => {
        if (event.value && event.value[0]) {
          onResult(event.value[0]);
        }
      };

      Voice.onSpeechError = (error: any) => {
        onError(error);
      };

      await Voice.start('en-US');
    } catch (error) {
      onError(error);
    }
  },

  stopListening: async () => {
    if (isVoiceAvailable && Voice) {
      try {
        await Voice.stop();
      } catch (error) {
        console.error('Error stopping voice:', error);
      }
    }
  },

  destroy: () => {
    if (isVoiceAvailable && Voice) {
      try {
        Voice.destroy().then(() => {
          if (Voice.removeAllListeners) {
            Voice.removeAllListeners();
          }
        });
      } catch (error) {
        console.error('Error destroying voice:', error);
      }
    }
  },
};
