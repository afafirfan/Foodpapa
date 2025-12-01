import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, TextInput, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCart } from './CartContext';
import { useUserMode } from './UserModeContext';
import { useMagnify } from './MagnifyContext';
import { SpeakButton } from './SpeakButton';
import { useLanguage } from './LanguageContext';
import { translateText } from './restaurantData';



export default function CartScreen() {
  const [voucher, setVoucher] = useState('');
  const router = useRouter();
  const { cartItems, updateQuantity, removeFromCart, getCartTotal } = useCart();
  const { userMode } = useUserMode();
  const { isMagnified, toggleMagnify, textScale } = useMagnify();
  const { language, t } = useLanguage();
  
  const deliveryFee = 200;
  const discount = 300;
  const subTotal = getCartTotal();
  const grandTotal = subTotal + deliveryFee - discount;

  return (
    <SafeAreaView style={styles.safe}>
      {/* Purple header */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back-circle" size={36} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.myCart}>{t('yourCart')}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* Cart Items */}
        <View>
          {cartItems.length === 0 ? (
            <View style={styles.emptyCart}>
              <Text style={[styles.emptyCartText, userMode === 'normal' && { fontSize: 18 * textScale }]}>{t('emptyCart')}</Text>
              <TouchableOpacity onPress={() => {
                if (userMode === 'disabled') router.push('/home-disabled');
                else if (userMode === 'illiterate') router.push('/home-illiterate');
                else router.push('/home');
              }} style={styles.shopNowBtn}>
                <Text style={[styles.shopNowText, userMode === 'normal' && { fontSize: 16 * textScale }]}>{t('startShopping')}</Text>
              </TouchableOpacity>
            </View>
          ) : (
            cartItems.map((item) => (
              <View key={item.id} style={styles.cartItemBox}>
                <Image source={{ uri: item.img }} style={styles.itemImg} />
                <View style={{ flex: 1 }}>
                  <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                    <Text style={[styles.itemName, userMode === 'normal' && { fontSize: 16 * textScale }]}>{translateText(item.name, language)}</Text>
                    {userMode === 'illiterate' && <SpeakButton text={translateText(item.name, language)} size={14} />}
                  </View>
                  <Text style={[styles.restaurantName, userMode === 'normal' && { fontSize: 12 * textScale }]}>{translateText(item.restaurant, language)}</Text>
                  <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                    <Text style={[styles.itemPrice, userMode === 'normal' && { fontSize: 15 * textScale }]}>Rs.{item.price}</Text>
                    {userMode === 'illiterate' && <SpeakButton text={`Price ${item.price} rupees`} size={14} />}
                  </View>
                </View>
                <View style={styles.qtyBox}>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(item.id, item.quantity - 1)}>
                    <Ionicons name="remove" size={20} color="#7d31b5" />
                  </TouchableOpacity>
                  <Text style={[styles.qtyText, userMode === 'normal' && { fontSize: 16 * textScale }]}>{item.quantity}</Text>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(item.id, item.quantity + 1)}>
                    <Ionicons name="add" size={20} color="#7d31b5" />
                  </TouchableOpacity>
                </View>
                <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.removeBtn}>
                  <Ionicons name="trash-outline" size={18} color="#e74c3c" />
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>

        {/* Totals section */}
        <View style={styles.totalsSection}>
          <View style={styles.totalRow}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={[styles.totalLeft, userMode === 'normal' && { fontSize: 16 * textScale }]}>{t('subtotal')}</Text>
              {userMode === 'illiterate' && <SpeakButton text={t('subtotal')} size={14} />}
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={[styles.totalRight, userMode === 'normal' && { fontSize: 16 * textScale }]}>Rs.{subTotal}</Text>
              {userMode === 'illiterate' && <SpeakButton text={`${subTotal} rupees`} size={14} />}
            </View>
          </View>
          <View style={styles.totalRow}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={[styles.totalLeft, userMode === 'normal' && { fontSize: 16 * textScale }]}>{t('deliveryFee')}</Text>
              {userMode === 'illiterate' && <SpeakButton text={t('deliveryFee')} size={14} />}
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={[styles.totalRight, userMode === 'normal' && { fontSize: 16 * textScale }]}>Rs.{deliveryFee}</Text>
              {userMode === 'illiterate' && <SpeakButton text={`${deliveryFee} rupees`} size={14} />}
            </View>
          </View>
          {/* Voucher input row */}
          <View style={styles.voucherRow}>
            <TextInput 
              value={voucher}
              onChangeText={setVoucher}
              placeholder={t('add')}
              placeholderTextColor="#a26dcb"
              style={styles.voucherInput}
            />
            <TouchableOpacity style={styles.applyBtn}>
              <Text style={[styles.applyText, userMode === 'normal' && { fontSize: 15 * textScale }]}>{t('confirm')}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.totalRow}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={[styles.totalLeft, userMode === 'normal' && { fontSize: 16 * textScale }]}>{t('discount') || 'Discount'}</Text>
              {userMode === 'illiterate' && <SpeakButton text={t('discount') || 'Discount'} size={14} />}
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={[styles.totalRight, userMode === 'normal' && { fontSize: 16 * textScale }]}>Rs.300</Text>
              {userMode === 'illiterate' && <SpeakButton text="300 rupees" size={14} />}
            </View>
          </View>
          <View style={[styles.totalRow, { marginTop: 14 }]}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={[styles.subTotalLabel, { fontWeight: 'bold' }, userMode === 'normal' && { fontSize: 18 * textScale }]}>{t('total')}</Text>
              {userMode === 'illiterate' && <SpeakButton text={t('total')} size={16} />}
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={[styles.totalRight, { fontWeight: 'bold' }, userMode === 'normal' && { fontSize: 16 * textScale }]}>Rs.{grandTotal}</Text>
              {userMode === 'illiterate' && <SpeakButton text={`Total ${grandTotal} rupees`} size={16} />}
            </View>
          </View>
        </View>

        {/* Magnify Button for Normal Mode */}
        {userMode === 'normal' && (
          <TouchableOpacity style={styles.magnifyBtn} onPress={toggleMagnify}>
            <Ionicons name={isMagnified ? "contract" : "expand"} size={60} color="#fff" />
          </TouchableOpacity>
        )}

        {/* Confirm Button */}
        {cartItems.length > 0 && (
          <TouchableOpacity style={styles.confirmBtn} onPress={() => router.push('/address')}>
            <Text style={[styles.confirmText, userMode === 'normal' && { fontSize: 17 * textScale }]}>{t('proceedToCheckout')}</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  topBar: {
    backgroundColor: "#a26dcb",
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 7,
  },
  backBtn: { position: 'absolute', left: 12, zIndex: 10 },
  myCart: {
    flex: 1,
    textAlign: "center",
    color: "#fff",
    fontWeight: 'bold',
    fontSize: 20,
    letterSpacing: 1,
    marginLeft: 12,
  },
  container: { padding: 13, paddingBottom: 30 },
  cartItemBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: "#a26dcb",
    borderWidth: 1.2,
    borderRadius: 9,
    backgroundColor: "#fff",
    shadowColor: "#c09acf",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 15,
    padding: 8,
  },
  itemImg: {
    width: 60,
    height: 60,
    borderRadius: 13,
    marginRight: 12
  },
  itemName: { fontSize: 16, color: "#3b245a", fontWeight: "600" },
  itemPrice: { fontSize: 15, color: "#7d31b5", fontWeight: "500", marginTop: 7 },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: "#f3e7f8",
    borderRadius: 18,
    paddingHorizontal: 9,
    paddingVertical: 2,
    marginLeft: 10,
  },
  qtyBtn: { paddingHorizontal: 4, paddingVertical: 2 },
  qtyText: { paddingHorizontal: 8, fontWeight: '600', color: "#6d4399", fontSize: 16 },
  totalsSection: {
    borderTopWidth: 2,
    borderTopColor: "#e3cdfa",
    marginVertical: 14,
    paddingTop: 7,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 3,
  },
  totalLeft: { color: "#8e44ad", fontWeight: "500", fontSize: 16 },
  totalRight: { color: "#8336b7", fontWeight: "500", fontSize: 16 },
  subTotalLabel: { color: "#25133a", fontSize: 18 },
  voucherRow: {
    flexDirection: "row", alignItems: "center", marginVertical: 9
  },
  voucherInput: {
    flex: 1,
    backgroundColor: "#f3e7f8",
    borderRadius: 18,
    paddingLeft: 15,
    paddingVertical: 6,
    color: "#8336b7",
    fontSize: 16,
    borderWidth: 1.1, borderColor: "#e1c2fb",
    marginRight: 10,
  },
  applyBtn: {
    backgroundColor: "#d7aef7",
    borderRadius: 12,
    paddingHorizontal: 17,
    paddingVertical: 6,
    elevation: 2
  },
  applyText: { color: "#8153b3", fontWeight: "bold", fontSize: 15 },
  confirmBtn: {
    backgroundColor: "#2ecc40",
    borderRadius: 22,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 2
  },
  confirmText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 17,
    letterSpacing: 1
  },
  emptyCart: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyCartText: {
    fontSize: 18,
    color: '#6b4c93',
    marginBottom: 20,
  },
  shopNowBtn: {
    backgroundColor: '#a26dcb',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 20,
  },
  shopNowText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  restaurantName: {
    fontSize: 12,
    color: '#95a5a6',
    marginTop: 2,
  },
  removeBtn: {
    padding: 8,
    marginLeft: 8,
  },
  magnifyBtn: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#a26dcb',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    zIndex: 100,
  },
});