import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, SafeAreaView } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#a345b7' }}>
      <View style={styles.container}>
        {/* Logo */}
        <View style={styles.logoWrap}>
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3075/3075977.png' }}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Google Sign In */}
        <TouchableOpacity style={styles.googleBtn} onPress={() => router.push('/landing')}>
          <AntDesign name="google" size={24} color="#fff" style={{ marginRight: 9 }} />
          <Text style={styles.googleBtnText}>Sign in using Google</Text>
        </TouchableOpacity>

        {/* Create Account */}
        <TouchableOpacity style={styles.secondaryBtn} onPress={() => router.push('/signup')}>
          <Text style={styles.secondaryBtnText}>Create Account</Text>
        </TouchableOpacity>

        {/* Login */}
        <TouchableOpacity style={styles.loginBtn} onPress={() => router.push('/signin')}>
          <Text style={styles.loginBtnText}>Login</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    backgroundColor: "#a345b7"
  },
  logoWrap: {
    backgroundColor: "transparent",
    borderRadius: 20,
    padding: 20,
    marginBottom: 34,
    alignItems: 'center'
  },
  logo: {
    width: 130,
    height: 130,
    borderRadius: 65,
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#da3e4c',
    borderRadius: 25,
    paddingHorizontal: 24,
    paddingVertical: 11,
    marginBottom: 28,
    marginTop: 13,
    width: 260,
    alignSelf: 'center',
    justifyContent: 'center'
  },
  googleBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 17.5
  },
  secondaryBtn: {
    backgroundColor: '#fff',
    borderRadius: 25,
    marginVertical: 14,
    width: 260,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    marginBottom: 60,
    borderWidth: 2,
    borderColor: "#fff",
    shadowColor: "#6e0072",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.13,
    shadowRadius: 6,
  },
  secondaryBtnText: {
    color: "#a345b7",
    fontWeight: 'bold',
    fontSize: 18,
  },
  loginBtn: {
    backgroundColor: '#fff',
    borderRadius: 25,
    width: 180,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 11,
    marginTop: 15,
    shadowColor: "#6e0072",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.13,
    shadowRadius: 6,
  },
  loginBtnText: {
    color: "#000",
    fontWeight: 'bold',
    fontSize: 18,
  }
});