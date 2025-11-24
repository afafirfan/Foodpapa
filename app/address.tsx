import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useLanguage } from './LanguageContext';

const addresses = [
  {
    label: "Home",
    address: "Flat 101, Ayesha Palace, BMCHS, Bahadurabad, Karachi"
  },
  {
    label: "Work",
    address: "House 20, ABC Cottages, Gulshan e iqbal block 4, karachi"
  }
];

export default function AddressScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const [selectedAddress, setSelectedAddress] = useState(0);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back-circle" size={36} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('addresses')}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* Deliver At label */}
        <Text style={styles.deliverAt}>{t('selectDeliveryAddress')}</Text>
        <View style={styles.addressListBox}>
          {addresses.map((item, idx) => (
            <TouchableOpacity 
              key={item.label} 
              style={[styles.addressBox, selectedAddress === idx && styles.selectedAddressBox]} 
              onPress={() => setSelectedAddress(idx)}
            >
              <View style={styles.addressContent}>
                <Text style={styles.addrLabel}>{item.label}</Text>
                <Text style={styles.addrDetail}>{item.address}</Text>
              </View>
              <View style={[styles.radioButton, selectedAddress === idx && styles.radioButtonSelected]}>
                {selectedAddress === idx && <View style={styles.radioButtonInner} />}
              </View>
            </TouchableOpacity>
          ))}
        </View>
        {/* Add New Button */}
        <TouchableOpacity style={styles.addBtn} onPress={() => router.push('/add-address')}>
          <Text style={styles.addBtnText}>{t('addNewAddress')}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.checkoutBtn} onPress={() => router.push('/checkout')}>
          <Text style={styles.checkoutBtnText}>{t('proceedToCheckout')}</Text>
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
  headerTitle: {
    flex: 1,
    textAlign: "center",
    color: "#fff",
    fontWeight: 'bold',
    fontSize: 22,
    letterSpacing: 1,
  },
  container: {
    padding: 20,
    paddingBottom: 40
  },
  deliverAt: {
    color: "#a26dcb",
    fontWeight: "700",
    fontSize: 18,
    marginBottom: 15,
    marginTop: 5
  },
  addressListBox: {
    marginBottom: 25,
  },
  addressBox: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#e1d5f0",
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
    elevation: 4,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedAddressBox: {
    borderColor: "#a26dcb",
    backgroundColor: "#f8f4fc",
  },
  addressContent: {
    flex: 1,
  },
  addrLabel: {
    color: "#a26dcb",
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 8
  },
  addrDetail: {
    color: "#6b4c93",
    fontSize: 15,
    lineHeight: 22,
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#d1c4e9",
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 15,
  },
  radioButtonSelected: {
    borderColor: "#a26dcb",
  },
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#a26dcb",
  },
  addBtn: {
    alignSelf: "center",
    backgroundColor: "#fff",
    borderColor: "#a26dcb",
    borderWidth: 2,
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 40,
    marginBottom: 20,
    elevation: 3,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  addBtnText: {
    color: "#a26dcb",
    fontWeight: "bold",
    fontSize: 16,
    letterSpacing: 0.5,
  },
  checkoutBtn: {
    backgroundColor: "#a26dcb",
    borderRadius: 25,
    paddingVertical: 16,
    paddingHorizontal: 40,
    alignItems: 'center',
    elevation: 6,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    marginHorizontal: 20,
  },
  checkoutBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    letterSpacing: 1,
  }
});