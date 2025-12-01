import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Animated, ScrollView } from 'react-native';
import { AntDesign, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCart } from './CartContext';
import { useUserMode } from './UserModeContext';
import { useOrders } from './OrderContext';
import { useLanguage } from './LanguageContext';
import { translateText } from './restaurantData';

export default function OrderConfirmationScreen() {
  const router = useRouter();
  const { clearCart, cartItems } = useCart();
  const { userMode } = useUserMode();
  const { orders } = useOrders();
  const { language, t } = useLanguage();
  const [scaleAnim] = useState(new Animated.Value(0));
  const [fadeAnim] = useState(new Animated.Value(0));
  
  // Get the most recent order
  const latestOrder = orders.length > 0 ? orders[0] : null;
  
  useEffect(() => {
    clearCart();
    
    // Animations
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header with Close Icon */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.helpBtn} onPress={() => {
          if (userMode === 'disabled') router.push('/home-disabled');
          else if (userMode === 'illiterate') router.push('/home-illiterate');
          else router.push('/home');
        }}>
          <Ionicons name="close" size={32} color="#e74c3c" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Success Animation */}
        <Animated.View style={[styles.successContainer, { transform: [{ scale: scaleAnim }] }]}>
          <View style={styles.checkmarkCircle}>
            <AntDesign name="check" size={70} color="#fff" />
          </View>
        </Animated.View>

        <Animated.View style={{ opacity: fadeAnim }}>
          {/* Success Message */}
          <Text style={styles.successTitle}>{t('orderPlaced')}</Text>
          <Text style={styles.successSubtitle}>
            {language === 'en' ? 'Your delicious food is on its way' : 'آپ کا لذیذ کھانا آ رہا ہے'}
          </Text>

          {/* Order Info Card */}
          <View style={styles.orderCard}>
            <View style={styles.cardHeader}>
              <MaterialIcons name="restaurant" size={24} color="#a26dcb" />
              <Text style={styles.resName}>{translateText(latestOrder?.restaurant || 'Restaurant', language)}</Text>
            </View>
            
            <View style={styles.divider} />
            
            {latestOrder?.items && (
              <View style={styles.itemsContainer}>
                <Text style={styles.itemsLabel}>{language === 'en' ? 'Items' : 'اشیاء'}</Text>
                <Text style={styles.itemsText}>{translateText(latestOrder.items, language)}</Text>
              </View>
            )}
            
            {latestOrder?.total && (
              <View style={styles.totalContainer}>
                <Text style={styles.totalLabel}>{language === 'en' ? 'Total Amount' : 'کل رقم'}</Text>
                <Text style={styles.totalValue}>{latestOrder.total}</Text>
              </View>
            )}
            
            <View style={styles.divider} />
            
            <View style={styles.statusContainer}>
              <View style={styles.statusIconBox}>
                <Ionicons name="time" size={20} color="#a26dcb" />
              </View>
              <View style={styles.statusInfo}>
                <Text style={styles.statusLabel}>{language === 'en' ? 'Status' : 'حالت'}</Text>
                <Text style={styles.statusText}>{latestOrder?.status || (language === 'en' ? 'Preparing Order' : 'آرڈر تیار ہو رہا ہے')}</Text>
              </View>
            </View>

            <View style={styles.estimatedContainer}>
              <View style={styles.estimatedIconBox}>
                <Ionicons name="bicycle" size={20} color="#27ae60" />
              </View>
              <View style={styles.estimatedInfo}>
                <Text style={styles.estimatedLabel}>{t('estimatedDelivery')}</Text>
                <Text style={styles.estimatedValue}>{language === 'en' ? '30-40 minutes' : '30-40 منٹ'}</Text>
              </View>
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.actionsCard}>
            <Text style={styles.actionsTitle}>{language === 'en' ? 'Need Assistance?' : 'مدد چاہیے؟'}</Text>
            
            <TouchableOpacity style={styles.actionBtn} onPress={() => router.push('/chat')}>
              <View style={styles.actionIconContainer}>
                <Ionicons name="chatbubbles" size={24} color="#a26dcb" />
              </View>
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>{language === 'en' ? 'Chat with Agent' : 'ایجنٹ سے بات کریں'}</Text>
                <Text style={styles.actionSubtitle}>{language === 'en' ? 'Get instant support' : 'فوری مدد حاصل کریں'}</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#ccc" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtn} onPress={() => router.push('/cancel-order')}>
              <View style={[styles.actionIconContainer, { backgroundColor: '#fee' }]}>
                <Ionicons name="close-circle" size={24} color="#e74c3c" />
              </View>
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>{language === 'en' ? 'Cancel Order' : 'آرڈر منسوخ کریں'}</Text>
                <Text style={styles.actionSubtitle}>{language === 'en' ? 'Cancel within 2 minutes' : '2 منٹ میں منسوخ کریں'}</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#ccc" />
            </TouchableOpacity>
          </View>

          {/* Home Button */}
          <TouchableOpacity style={styles.homeBtn} onPress={() => {
            if (userMode === 'disabled') router.push('/home-disabled');
            else if (userMode === 'illiterate') router.push('/home-illiterate');
            else router.push('/home');
          }}>
            <Ionicons name="home" size={24} color="#fff" />
            <Text style={styles.homeBtnText}>{t('backToHome')}</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { 
    flex: 1, 
    backgroundColor: "#f8f9fa" 
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 10,
  },
  helpBtn: {
    backgroundColor: "#fff",
    borderRadius: 25,
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#e74c3c",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  successContainer: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  },
  checkmarkCircle: {
    backgroundColor: "#27ae60",
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    elevation: 8,
    shadowColor: "#27ae60",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  successTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2c3e50",
    textAlign: "center",
    marginBottom: 10,
  },
  successSubtitle: {
    fontSize: 16,
    color: "#6c757d",
    textAlign: "center",
    marginBottom: 30,
  },
  orderCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    elevation: 6,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 15,
  },
  resName: {
    fontWeight: "bold",
    fontSize: 22,
    color: "#2c3e50",
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: "#e9ecef",
    marginVertical: 15,
  },
  itemsContainer: {
    marginBottom: 12,
  },
  itemsLabel: {
    fontSize: 14,
    color: "#6c757d",
    marginBottom: 4,
  },
  itemsText: {
    fontSize: 16,
    color: "#2c3e50",
    fontWeight: "600",
  },
  totalContainer: {
    marginBottom: 12,
  },
  totalLabel: {
    fontSize: 14,
    color: "#6c757d",
    marginBottom: 4,
  },
  totalValue: {
    fontSize: 20,
    color: "#27ae60",
    fontWeight: "bold",
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    gap: 12,
  },
  statusIconBox: {
    backgroundColor: "#f8f4fc",
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  statusInfo: {
    flex: 1,
  },
  statusLabel: {
    fontSize: 14,
    color: "#6c757d",
    marginBottom: 2,
  },
  statusText: {
    color: "#a26dcb",
    fontWeight: "700",
    fontSize: 16,
  },
  estimatedContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  estimatedIconBox: {
    backgroundColor: "#e8f8f0",
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  estimatedInfo: {
    flex: 1,
  },
  estimatedLabel: {
    fontSize: 14,
    color: "#6c757d",
    marginBottom: 2,
  },
  estimatedValue: {
    color: "#27ae60",
    fontWeight: "bold",
    fontSize: 18,
  },
  actionsCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  actionsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 15,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    gap: 12,
  },
  actionIconContainer: {
    backgroundColor: "#f8f4fc",
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  actionTextContainer: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: 2,
  },
  actionSubtitle: {
    fontSize: 13,
    color: "#6c757d",
  },
  homeBtn: {
    backgroundColor: "#a26dcb",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    paddingVertical: 16,
    gap: 10,
    elevation: 6,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  homeBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    letterSpacing: 0.5,
  },
});