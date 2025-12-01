import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCart } from './CartContext';
import { useOrders } from './OrderContext';

export default function CardPaymentScreen() {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const router = useRouter();
  const { getCartTotal, cartItems, clearCart } = useCart();
  const { addOrder } = useOrders();
  
  const deliveryFee = 200;
  const discount = 300;
  const subTotal = getCartTotal();
  const total = subTotal + deliveryFee - discount;

  const handleConfirm = async () => {
    if (!cardNumber || !expiry || !cvv) {
      alert('Please fill in all card details');
      return;
    }

    const itemsText = cartItems.map(item => `${item.name} x${item.quantity}`).join(', ');
    await addOrder({
      restaurant: cartItems[0]?.restaurant || 'Restaurant',
      items: itemsText,
      total: `Rs.${total}`,
      status: 'Placed',
      user_mode: 'elderly'
    });
    clearCart();
    router.push('/order-confirmation');
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back-circle" size={36} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Card Payment</Text>
      </View>
      
      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
        {/* Order Summary */}
        <View style={styles.summarySection}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <View style={styles.totalRow}>
            <Text style={styles.totalLeft}>SubTotal ({cartItems.length} items)</Text>
            <Text style={styles.totalRight}>Rs.{subTotal}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLeft}>Delivery Fee</Text>
            <Text style={styles.totalRight}>Rs.{deliveryFee}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLeft}>Discount</Text>
            <Text style={styles.totalRight}>Rs.{discount}</Text>
          </View>
          <View style={styles.hr} />
          <View style={styles.totalRow}>
            <Text style={styles.finalLeft}>Total</Text>
            <Text style={styles.finalRight}>Rs.{total}</Text>
          </View>
        </View>

        {/* Card Details */}
        <View style={styles.cardSection}>
          <Text style={styles.sectionLabel}>Enter Card Details</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Enter 16 digit card number"
            maxLength={16}
            placeholderTextColor="#a26dcb"
            value={cardNumber}
            onChangeText={setCardNumber}
            keyboardType="numeric"
          />
          
          <View style={styles.row}>
            <View style={styles.halfInput}>
              <TextInput
                style={styles.input}
                placeholder="MM/YYYY"
                placeholderTextColor="#a26dcb"
                value={expiry}
                onChangeText={setExpiry}
                keyboardType="numeric"
                maxLength={7}
              />
              <Text style={styles.helpText}>Enter month and year</Text>
            </View>
            
            <View style={styles.halfInput}>
              <TextInput
                style={styles.input}
                placeholder="CVV"
                placeholderTextColor="#a26dcb"
                value={cvv}
                onChangeText={setCvv}
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry
              />
              <Text style={styles.helpText}>Enter CVV number</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
            <Text style={styles.confirmText}>Confirm Payment</Text>
          </TouchableOpacity>
        </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  summarySection: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 25,
    elevation: 4,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  sectionTitle: {
    color: "#a26dcb",
    fontWeight: "700",
    fontSize: 18,
    marginBottom: 15,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
    marginTop: 5,
  },
  totalLeft: { color: "#6b4c93", fontWeight: "500", fontSize: 16 },
  totalRight: { color: "#6b4c93", fontWeight: "500", fontSize: 16 },
  finalLeft: { fontWeight: "bold", color: "#a26dcb", fontSize: 18, marginTop: 5 },
  finalRight: { fontWeight: "bold", color: "#a26dcb", fontSize: 18, marginTop: 5 },
  hr: {
    borderTopColor: "#e1d5f0",
    borderTopWidth: 2,
    marginVertical: 15,
  },
  cardSection: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  sectionLabel: {
    color: "#a26dcb",
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center'
  },
  input: {
    borderWidth: 1.5,
    borderColor: "#a26dcb",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 15,
    color: "#a26dcb",
    fontSize: 16,
    backgroundColor: "#fff",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  halfInput: {
    flex: 1,
    marginHorizontal: 5,
  },
  helpText: {
    color: "#a26dcb",
    fontSize: 12,
    fontStyle: "italic",
    marginLeft: 4,
    marginBottom: 10,
    marginTop: -10,
  },
  confirmBtn: {
    backgroundColor: "#27ae60",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    marginTop: 20,
    elevation: 4,
    shadowColor: "#27ae60",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  confirmText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    letterSpacing: 1,
  },
});