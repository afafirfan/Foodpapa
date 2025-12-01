import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useLanguage } from './LanguageContext';

const MAP_IMAGE = "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=400&h=100&fit=crop"; 

export default function AddAddressScreen() {
  const [address, setAddress] = useState('');
  const [street, setStreet] = useState('');
  const [house, setHouse] = useState('');
  const [floor, setFloor] = useState('');
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <SafeAreaView style={styles.safe}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back-circle" size={36} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>{t('addNewAddress')}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* Map */}
        <Image source={{ uri: MAP_IMAGE }} style={styles.mapImg} resizeMode="cover" />

        {/* Form fields */}
        <Text style={styles.sectionLabel}>{t('deliveryAddress')}</Text>
        <TextInput
          style={styles.input}
          placeholder={t('enterFullAddress')}
          value={address}
          onChangeText={setAddress}
          placeholderTextColor="#a26dcb"
        />

        <TextInput
          style={styles.input}
          placeholder={t('enterCity')}
          value={street}
          onChangeText={setStreet}
          placeholderTextColor="#a26dcb"
        />
        <View style={styles.row}>
          <TextInput
            style={[styles.input, { flex: 1, marginRight: 18 }]}
            placeholder={t('enterPostalCode')}
            value={house}
            onChangeText={setHouse}
            placeholderTextColor="#a26dcb"
          />
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder={t('enterPhone')}
            value={floor}
            onChangeText={setFloor}
            placeholderTextColor="#a26dcb"
          />
        </View>

        {/* Save button */}
        <TouchableOpacity style={styles.saveBtn} onPress={() => router.back()}>
          <Text style={styles.saveBtnText}>{t('saveAddress')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f8f9fa" },
  topBar: {
    backgroundColor: "#a26dcb",
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginBottom: 20,
    elevation: 8,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  backBtn: { position: 'absolute', left: 20, zIndex: 10 },
  title: {
    flex: 1,
    textAlign: "center",
    color: "#fff",
    fontWeight: "bold",
    fontSize: 22,
    letterSpacing: 1,
  },
  container: {
    padding: 20,
    paddingBottom: 40
  },
  mapImg: {
    width: "100%",
    height: 200,
    borderRadius: 16,
    marginBottom: 25,
    backgroundColor: "#e3e3e3",
    elevation: 4,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  sectionLabel: {
    fontWeight: "700",
    fontSize: 18,
    color: "#a26dcb",
    marginBottom: 15,
    marginTop: 5
  },
  input: {
    borderWidth: 2,
    borderColor: "#e1d5f0",
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
    marginBottom: 16,
    color: "#6b4c93",
    fontSize: 16,
    backgroundColor: "#fff",
    elevation: 2,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  saveBtn: {
    backgroundColor: "#a26dcb",
    borderRadius: 25,
    alignItems: "center",
    marginTop: 30,
    paddingVertical: 16,
    elevation: 6,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  saveBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    letterSpacing: 1,
  },
});