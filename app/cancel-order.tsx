import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';

export default function OrderCancelConfirmScreen() {
  const router = useRouter();

  function onYes() {
    // Navigate back to home after canceling order
    router.push('/home');
  }

  function onNo() {
    router.back();
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.centerOuter}>
        <View style={styles.box}>
          <Text style={styles.headerText}>Are you sure you want to cancel your order?</Text>
          <TouchableOpacity style={styles.btnYes} onPress={onYes}>
            <Text style={styles.yesText}>Yes, Cancel Order</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnNo} onPress={onNo}>
            <Text style={styles.noText}>No, Keep Order</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)" },
  centerOuter: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },
  box: {
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingVertical: 40,
    paddingHorizontal: 30,
    alignItems: "center",
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    borderWidth: 2,
    borderColor: "#a26dcb",
    width: '100%',
    maxWidth: 350,
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2c3e50",
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 28,
  },
  btnYes: {
    backgroundColor: "#e74c3c",
    borderRadius: 25,
    width: '100%',
    paddingVertical: 15,
    marginBottom: 15,
    elevation: 4,
    shadowColor: "#e74c3c",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  yesText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  btnNo: {
    backgroundColor: "#a26dcb",
    borderRadius: 25,
    width: '100%',
    paddingVertical: 15,
    elevation: 4,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  noText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
    letterSpacing: 0.5,
  }
});