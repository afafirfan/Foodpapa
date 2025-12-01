import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCart } from './CartContext';
import { useOrders } from './OrderContext';
import { useUserMode } from './UserModeContext';
import { SpeakButton } from './SpeakButton';
import { useLanguage } from './LanguageContext';
import { translateText } from './restaurantData';

export default function CheckoutScreen() {
  const [paymentType, setPaymentType] = useState('Cash On Delivery');
  const router = useRouter();
  const { getCartTotal, cartItems, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { userMode } = useUserMode();
  const { language, t } = useLanguage();
  
  const deliveryFee = 200;
  const discount = 300;
  const subTotal = getCartTotal();
  const total = subTotal + deliveryFee - discount;

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back-circle" size={36} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('checkout')}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        {/* Order Summary */}
        <View style={styles.summaryBox}>
          <Text style={styles.sectionTitle}>{t('orderSummary')}</Text>
          <View style={styles.totalRow}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.totalLeft}>{t('subtotal')} ({cartItems.length} {language === 'en' ? 'items' : 'اشیاء'})</Text>
              {userMode === 'illiterate' && <SpeakButton text={`${t('subtotal')} ${cartItems.length} ${language === 'en' ? 'items' : 'اشیاء'}`} size={14} />}
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.totalRight}>Rs.{subTotal}</Text>
              {userMode === 'illiterate' && <SpeakButton text={`${subTotal} rupees`} size={14} />}
            </View>
          </View>
          <View style={styles.totalRow}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.totalLeft}>{t('deliveryFee')}</Text>
              {userMode === 'illiterate' && <SpeakButton text={t('deliveryFee')} size={14} />}
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.totalRight}>Rs.{deliveryFee}</Text>
              {userMode === 'illiterate' && <SpeakButton text={`${deliveryFee} rupees`} size={14} />}
            </View>
          </View>
          <View style={styles.totalRow}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.totalLeft}>{t('discount')}</Text>
              {userMode === 'illiterate' && <SpeakButton text={t('discount')} size={14} />}
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.totalRight}>Rs.{discount}</Text>
              {userMode === 'illiterate' && <SpeakButton text={`${discount} rupees discount`} size={14} />}
            </View>
          </View>
          <View style={styles.hr} />
          <View style={styles.totalRow}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.finalLeft}>{t('total')}</Text>
              {userMode === 'illiterate' && <SpeakButton text={t('total')} size={16} />}
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.finalRight}>Rs.{total}</Text>
              {userMode === 'illiterate' && <SpeakButton text={`Total ${total} rupees`} size={16} />}
            </View>
          </View>
        </View>

        {/* Payment Type Box */}
        <View style={styles.paymentBox}>
          <Text style={styles.paymentLabel}>{t('paymentMethod')}</Text>
          <TouchableOpacity
            style={[
              styles.payBtn,
              paymentType === "Cash On Delivery" && styles.payBtnActive
            ]}
            onPress={() => setPaymentType("Cash On Delivery")}
          >
            <Ionicons name="cash-outline" size={24} color={paymentType === "Cash On Delivery" ? "#a26dcb" : "#a26dcb"} />
            <Text style={[
              styles.payBtnText,
              paymentType === "Cash On Delivery" && styles.payBtnTextActive
            ]}>{ t('cashOnDelivery')}</Text>
            {userMode === 'illiterate' && <SpeakButton text={t('cashOnDelivery')} size={16} />}
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.payBtn,
              paymentType === "Card" && styles.payBtnActive
            ]}
            onPress={() => {
              setPaymentType("Card");
              router.push('/card-payment');
            }}
          >
            <Ionicons name="card-outline" size={24} color={paymentType === "Card" ? "#a26dcb" : "#a26dcb"} />
            <Text style={[
              styles.payBtnText,
              paymentType === "Card" && styles.payBtnTextActive
            ]}>{t('cardPayment')}</Text>
            {userMode === 'illiterate' && <SpeakButton text={t('cardPayment')} size={16} />}
          </TouchableOpacity>
        </View>

        {/* Place Order Button */}
        <TouchableOpacity style={styles.placeOrderBtn} onPress={() => {
          const itemsText = cartItems.map(item => `${item.name} x${item.quantity}`).join(', ');
          addOrder({
            restaurant: cartItems[0]?.restaurant || 'Restaurant',
            items: itemsText,
            total: `Rs.${total}`,
            status: 'Placed',
            user_mode: 'elderly'
          });
          clearCart();
          router.push('/order-confirmation');
        }}>
          <Text style={styles.placeOrderText}>{t('placeOrder')}</Text>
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
  body: {
    padding: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    color: "#a26dcb",
    fontWeight: "700",
    fontSize: 18,
    marginBottom: 15,
  },
  summaryBox: {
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
  paymentBox: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
    elevation: 4,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  paymentLabel: {
    color: "#a26dcb",
    fontWeight: "700",
    fontSize: 18,
    marginBottom: 15,
    textAlign: 'center',
  },
  payBtn: {
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#e1d5f0",
    marginVertical: 8,
    alignItems: 'center',
    paddingVertical: 15,
    elevation: 2,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  payBtnText: {
    color: "#6b4c93",
    fontWeight: "600",
    fontSize: 16,
    letterSpacing: 0.5,
    marginLeft: 10,
  },
  payBtnActive: {
    backgroundColor: "#f8f4fc",
    borderColor: "#a26dcb",
  },
  payBtnTextActive: {
    color: "#a26dcb",
    fontWeight: 'bold'
  },
  placeOrderBtn: {
    backgroundColor: "#a26dcb",
    borderRadius: 25,
    paddingVertical: 18,
    alignItems: 'center',
    elevation: 6,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  placeOrderText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    letterSpacing: 1,
  }
});