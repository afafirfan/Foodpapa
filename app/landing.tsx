import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useUserMode } from './UserModeContext';

const FoodPapaScreen = () => {
  const router = useRouter();
  const { setUserMode } = useUserMode();
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>FOODPAPA</Text>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&h=200&fit=crop' }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>
      <TouchableOpacity style={styles.button} onPress={() => { setUserMode('elderly'); router.push('/home'); }}>
        <Text style={styles.buttonText}>Elderly</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => { setUserMode('disabled'); router.push('/home-disabled'); }}>
        <Text style={styles.buttonText}>Disabled</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => { setUserMode('illiterate'); router.push('/home-illiterate'); }}>
        <Text style={styles.buttonText}>Illiterate</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 32,
    letterSpacing: 2,
    color: '#a345b7',
    marginBottom: 40,
    textAlign: 'center',
  },
  imageContainer: {
    marginBottom: 50,
    backgroundColor: '#a345b7',
    borderRadius: 120,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    width: 240,
    height: 240,
    elevation: 8,
    shadowColor: '#a345b7',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 100,
  },
  button: {
    width: 280,
    height: 65,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 12,
    borderRadius: 32,
    elevation: 4,
    shadowColor: '#a345b7',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    borderWidth: 2,
    borderColor: '#a345b7',
  },
  buttonText: {
    fontWeight: 'bold',
    fontSize: 22,
    color: '#a345b7',
    letterSpacing: 1,
  },

});

export default FoodPapaScreen;