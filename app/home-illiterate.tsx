import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView, Modal, TextInput, Alert } from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCart } from './CartContext';
import { useOrders } from './OrderContext';
import { useAuth } from './AuthContext';
import { useLanguage } from './LanguageContext';
import { useTracking } from './TrackingContext';
import { TrackableButton } from '../components/TrackableButton';
import * as Speech from 'expo-speech';
import { categories, getPopularRestaurants, getAllRestaurants, translateText } from './restaurantData';

const voiceRestaurants = [
  { id: 1, name: "Student Biryani", items: [{ name: "Chicken Biryani", price: 300 }, { name: "Mutton Biryani", price: 400 }] },
  { id: 4, name: "Burger Lab", items: [{ name: "Cheese Burger", price: 400 }, { name: "Beef Burger", price: 450 }] },
  { id: 7, name: "Pizza Point", items: [{ name: "Chicken Tikka Pizza", price: 850 }, { name: "Veggie Pizza", price: 700 }] },
];

const voiceAddresses = [
  { id: 'A', label: 'Home', full: 'House 123, Street 5, DHA Phase 2, Karachi' },
  { id: 'B', label: 'Office', full: 'Office 45, Building 7, Clifton, Karachi' },
];

export default function HomeIlliterateScreen() {
  const popularRestaurants = getPopularRestaurants();
  const allRestaurants = getAllRestaurants();
  const router = useRouter();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const { getCartCount } = useCart();
  const { orders, addOrder } = useOrders();
  const { user } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();
  const { trackClick, trackNavigation } = useTracking();
  
  const [step, setStep] = useState(1);
  const [selectedRestaurant, setSelectedRestaurant] = useState<any>(null);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [selectedAddress, setSelectedAddress] = useState<any>(null);
  const [defaultAddress, setDefaultAddress] = useState<any>(voiceAddresses[0]);
  const [input, setInput] = useState('');
  const inputRef = React.useRef<TextInput>(null);
  


  const handleRestaurantPress = (restaurant: any) => {
    trackNavigation('restaurant', { user_mode: 'illiterate', restaurant_id: restaurant.id, restaurant_name: restaurant.name });
    Speech.speak(`Opening ${restaurant.name}`, { language: 'en' });
    router.push(`/restaurant?id=${restaurant.id}`);
  };

  const startVoiceOrder = async () => {
    trackClick('voice_order_start', 'Start Voice Order', { user_mode: 'illiterate' });
    await Speech.stop();
    setShowVoiceModal(true);
    setStep(1);
    setSelectedRestaurant(null);
    setSelectedItem(null);
    setSelectedAddress(null);
    setInput('');
    setIsProcessing(false);
    setTimeout(() => {
      Speech.speak('Select a restaurant', { 
        language: 'en', 
        rate: 0.85,
        pitch: 1.0
      });
    }, 700);
  };

  const [isProcessing, setIsProcessing] = React.useState(false);

  const handleInput = (value: string) => {
    setInput(value);
    const lower = value.toLowerCase().trim();
    
    // Allow single character for address selection (A/B), otherwise require 2+ characters
    if (isProcessing) return;
    if (step !== 3 && value.trim().length < 2) return;
    if (step === 3 && value.trim().length < 1) return;
    
    if (step === 1) {
      const restaurant = voiceRestaurants.find(r => lower.includes(r.name.toLowerCase()));
      if (restaurant) {
        trackClick('voice_restaurant_selected', restaurant.name, { user_mode: 'illiterate', restaurant_id: restaurant.id, step: 1 });
        setIsProcessing(true);
        setSelectedRestaurant(restaurant);
        Speech.stop();
        setTimeout(() => {
          setInput('');
          setStep(2);
          setTimeout(() => {
            Speech.speak('Select an item', { 
              language: 'en', 
              rate: 0.85,
              pitch: 1.0
            });
            setIsProcessing(false);
            setTimeout(() => {
              inputRef.current?.focus();
            }, 150);
          }, 200);
        }, 100);
      }
    } else if (step === 2 && selectedRestaurant) {
      const item = selectedRestaurant.items.find((i: any) => lower.includes(i.name.toLowerCase()));
      if (item) {
        trackClick('voice_item_selected', item.name, { user_mode: 'illiterate', item_name: item.name, price: item.price, step: 2 });
        setIsProcessing(true);
        setSelectedItem(item);
        Speech.stop();
        setTimeout(() => {
          setInput('');
          setStep(3);
          setTimeout(() => {
            Speech.speak(`Select delivery address. Address A: ${voiceAddresses[0].label}. Address B: ${voiceAddresses[1].label}`, { 
              language: 'en', 
              rate: 0.85,
              pitch: 1.0
            });
            setIsProcessing(false);
            setTimeout(() => {
              inputRef.current?.focus();
            }, 150);
          }, 200);
        }, 100);
      }
    } else if (step === 3) {
      let selectedAddr = null;
      if (lower === 'a' || lower.includes('home')) {
        selectedAddr = voiceAddresses[0];
      } else if (lower === 'b' || lower.includes('office')) {
        selectedAddr = voiceAddresses[1];
      } else if (lower.includes('default')) {
        selectedAddr = defaultAddress;
      }
      
      if (selectedAddr) {
        trackClick('voice_address_selected', selectedAddr.label, { user_mode: 'illiterate', address_id: selectedAddr.id, address_label: selectedAddr.label, step: 3 });
        setIsProcessing(true);
        setSelectedAddress(selectedAddr);
        setDefaultAddress(selectedAddr);
        Speech.stop();
        setTimeout(() => {
          setInput('');
          setStep(4);
          setTimeout(() => {
            Speech.speak(`Your total amount to pay is ${selectedItem.price} rupees. Choose payment method. Cash on Delivery or Card`, { 
              language: 'en', 
              rate: 0.85,
              pitch: 1.0
            });
            setIsProcessing(false);
            setTimeout(() => {
              inputRef.current?.focus();
            }, 150);
          }, 200);
        }, 100);
      }
    } else if (step === 4) {
      if (lower.includes('cash')) {
        trackClick('voice_payment_selected', 'Cash on Delivery', { user_mode: 'illiterate', payment_method: 'Cash on Delivery', step: 4 });
        setIsProcessing(true);
        Speech.stop();
        placeOrder('Cash on Delivery');
      } else if (lower.includes('card')) {
        trackClick('voice_payment_selected', 'Card', { user_mode: 'illiterate', payment_method: 'Card', step: 4 });
        setIsProcessing(true);
        Speech.stop();
        placeOrder('Card');
      }
    }
  };

  const placeOrder = async (payment: string) => {
    trackClick('voice_order_complete', 'Order Placed via Voice', { 
      user_mode: 'illiterate', 
      restaurant: selectedRestaurant.name, 
      item: selectedItem.name, 
      total: selectedItem.price,
      payment_method: payment
    });
    await addOrder({
      restaurant: selectedRestaurant.name,
      items: selectedItem.name,
      total: `Rs.${selectedItem.price}`,
      status: 'Placed',
      user_mode: 'illiterate'
    });
    
    Speech.speak('Your order has been placed successfully.', { 
      language: 'en',
      rate: 0.85,
      pitch: 1.0
    });
    
    setTimeout(() => {
      setShowVoiceModal(false);
      setStep(1);
      setSelectedRestaurant(null);
      setSelectedItem(null);
      setSelectedAddress(null);
      setIsProcessing(false);
      router.push('/order-confirmation');
    }, 2000);
  };

  const speakText = (text: string) => {
    trackClick('tts_speak', text, { user_mode: 'illiterate', tts_text: text });
    Speech.speak(text, { language: 'en' });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.mainScroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.locationRow}>
              <Ionicons name="location-sharp" size={20} color="#a26dcb"/>
              <Text style={styles.locationText}>{t('location')}</Text>
            </View>
            <Text style={styles.greetingText}>{t('hi')}, {user?.username || 'User'}! 👋</Text>
          </View>
          <TrackableButton elementId="lang_toggle" elementLabel="Language Toggle" metadata={{ user_mode: 'illiterate', language }} style={styles.langBtn} onPress={toggleLanguage}>
            <Text style={styles.langText}>{language === 'en' ? 'اردو' : 'EN'}</Text>
          </TrackableButton>
          <TrackableButton elementId="notifications" elementLabel="Notifications" metadata={{ user_mode: 'illiterate' }} style={styles.notifBtn} onPress={() => setShowNotifications(true)}>
            <Ionicons name="notifications" size={24} color="#a26dcb" />
            {orders.length > 0 && (
              <View style={styles.notificationBadge}>
                <Text style={styles.badgeText}>{orders.length}</Text>
              </View>
            )}
          </TrackableButton>
        </View>

        {/* Search Bar */}
        <TrackableButton elementId="search_bar" elementLabel="Search" metadata={{ user_mode: 'illiterate' }} style={styles.searchContainer} onPress={() => { trackNavigation('search', { user_mode: 'illiterate' }); router.push('/search'); }}>
          <Ionicons name="search" size={24} color="#a26dcb" />
          <Text style={styles.searchPlaceholder}>{t('search')}</Text>
          <Ionicons name="mic" size={24} color="#a26dcb" />
        </TrackableButton>

        {/* Categories */}
        <View style={styles.section}>
          <View style={{flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 16}}>
            <Text style={styles.sectionTitle}>{t('categories')}</Text>
            <TrackableButton elementId="tts_categories" elementLabel="Speak Categories" metadata={{ user_mode: 'illiterate', tts_text: 'Categories' }} onPress={() => speakText('Categories')} style={{marginLeft: 8}}>
              <Ionicons name="mic" size={18} color="#a26dcb" />
            </TrackableButton>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContainer}>
            {categories.map((cat) => (
              <TouchableOpacity key={cat.label} style={styles.categoryCard}>
                <Image source={{ uri: cat.img }} style={styles.categoryImg} />
                <Text style={styles.categoryText}>{translateText(cat.label, language)}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Popular Restaurants */}
        <View style={styles.section}>
          <View style={{flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 16}}>
            <Text style={styles.sectionTitle}>{t('popular')}</Text>
            <TrackableButton elementId="tts_popular" elementLabel="Speak Popular Restaurants" metadata={{ user_mode: 'illiterate', tts_text: 'Popular Restaurants' }} onPress={() => speakText('Popular Restaurants')} style={{marginLeft: 8}}>
              <Ionicons name="mic" size={18} color="#a26dcb" />
            </TrackableButton>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.popularContainer}>
            {popularRestaurants.map((restaurant) => (
              <TouchableOpacity key={restaurant.id} style={styles.popularCard} onPress={() => handleRestaurantPress(restaurant)}>
                <Image source={{ uri: restaurant.img }} style={styles.popularImg} />
                <View style={styles.popularBadge}>
                  <FontAwesome name="star" size={12} color="#fff" />
                  <Text style={styles.popularBadgeText}>{restaurant.rating}</Text>
                </View>
                <View style={styles.popularInfo}>
                  <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                    <Text style={styles.popularName} numberOfLines={1}>{translateText(restaurant.name, language)}</Text>
                    <TouchableOpacity onPress={() => speakText(restaurant.name)}>
                      <Ionicons name="mic" size={16} color="#a26dcb" />
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.popularCuisine} numberOfLines={1}>{restaurant.cuisine.split(' • ').map(c => translateText(c.trim(), language)).join(' • ')}</Text>
                  <View style={styles.popularMeta}>
                    <View style={styles.metaItem}>
                      <Ionicons name="time-outline" size={14} color="#6b4c93" />
                      <Text style={styles.metaText}>{restaurant.deliveryTime}</Text>
                    </View>
                    <Text style={styles.deliveryFee}>{restaurant.deliveryFee}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* All Restaurants */}
        <View style={styles.section}>
          <View style={{flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 16}}>
            <Text style={styles.sectionTitle}>{t('allRestaurants')}</Text>
            <TrackableButton elementId="tts_all_restaurants" elementLabel="Speak All Restaurants" metadata={{ user_mode: 'illiterate', tts_text: 'All Restaurants' }} onPress={() => speakText('All Restaurants')} style={{marginLeft: 8}}>
              <Ionicons name="mic" size={18} color="#a26dcb" />
            </TrackableButton>
          </View>
          <View style={styles.restaurantsGrid}>
            {allRestaurants.map((restaurant) => (
              <TouchableOpacity key={restaurant.id} style={styles.gridCard} onPress={() => handleRestaurantPress(restaurant)}>
                <Image source={{ uri: restaurant.img }} style={styles.gridImg} />
                <View style={styles.gridBadge}>
                  <FontAwesome name="star" size={10} color="#fff" />
                  <Text style={styles.gridBadgeText}>{restaurant.rating}</Text>
                </View>
                <View style={styles.gridInfo}>
                  <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4}}>
                    <Text style={styles.gridName} numberOfLines={1}>{translateText(restaurant.name, language)}</Text>
                    <TouchableOpacity onPress={() => speakText(restaurant.name)}>
                      <Ionicons name="mic" size={14} color="#a26dcb" />
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.gridCuisine} numberOfLines={1}>{restaurant.cuisine.split(' • ').map(c => translateText(c.trim(), language)).join(' • ')}</Text>
                  <View style={styles.gridFooter}>
                    <View style={styles.gridMeta}>
                      <Ionicons name="time-outline" size={12} color="#6b4c93" />
                      <Text style={styles.gridMetaText}>{restaurant.deliveryTime}</Text>
                    </View>
                    <Text style={styles.gridFee}>{restaurant.deliveryFee}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={{height: 20}} />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomBar}>
        <TrackableButton elementId="nav_home" elementLabel="Home" metadata={{ user_mode: 'illiterate' }} style={styles.navItem} onPress={() => {}}>
          <Ionicons name="home" size={36} color="#fff" />
          <Text style={styles.navLabel}>{t('home')}</Text>
        </TrackableButton>
        <TrackableButton elementId="voice_order_button" elementLabel="Voice Order" metadata={{ user_mode: 'illiterate' }} style={styles.cartButton} onPress={startVoiceOrder}>
          <Ionicons name="mic" size={56} color="#fff" />
        </TrackableButton>
        <TrackableButton elementId="nav_account" elementLabel="Account" metadata={{ user_mode: 'illiterate' }} style={styles.navItem} onPress={() => { trackNavigation('account', { user_mode: 'illiterate' }); router.push('/account'); }}>
          <Ionicons name="person" size={36} color="#fff" />
          <Text style={styles.navLabel}>{t('account')}</Text>
        </TrackableButton>
      </View>

      {/* Voice Order Modal */}
      <Modal 
        animationType="slide" 
        transparent={true} 
        visible={showVoiceModal} 
        onRequestClose={() => setShowVoiceModal(false)}
        onShow={() => {
          setTimeout(() => {
            inputRef.current?.focus();
          }, 100);
        }}
      >
        <View style={styles.voiceModalOverlay}>
          <View style={styles.voiceModalCard}>
            <TouchableOpacity style={styles.closeBtn} onPress={() => {
              Speech.stop();
              setShowVoiceModal(false);
            }}>
              <Ionicons name="close" size={28} color="#6c757d" />
            </TouchableOpacity>
            
            <View style={styles.stepIndicator}>
              {[1,2,3,4].map(s => (
                <View key={s} style={[styles.stepDot, step >= s && styles.stepDotActive]} />
              ))}
            </View>

            <Ionicons name="mic" size={60} color="#a26dcb" />
            <Text style={styles.voiceModalTitle}>Voice Ordering - Step {step} of 4</Text>
            
            <TextInput
              ref={inputRef}
              style={styles.voiceInput}
              placeholder="Say or type your choice..."
              value={input}
              onChangeText={handleInput}
              editable={!isProcessing}
              autoCapitalize="none"
              autoCorrect={false}
            />

            {step === 4 && selectedItem && (
              <View style={styles.totalPriceBox}>
                <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}>
                  <Text style={styles.totalPriceLabel}>Total Amount</Text>
                  <TouchableOpacity onPress={() => speakText(`Total amount ${selectedItem.price} rupees`)} style={{marginLeft: 8}}>
                    <Ionicons name="mic" size={16} color="#856404" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.totalPriceValue}>Rs. {selectedItem.price}</Text>
              </View>
            )}

            <ScrollView style={styles.optionsList} showsVerticalScrollIndicator={false}>
              {step === 1 && voiceRestaurants.map((r) => (
                <TouchableOpacity key={r.id} style={styles.optionBtn} onPress={() => handleInput(r.name)}>
                  <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                    <Text style={styles.optionText}>{r.name}</Text>
                    <TouchableOpacity onPress={() => speakText(r.name)}>
                      <Ionicons name="mic" size={20} color="#a26dcb" />
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              ))}
              {step === 2 && selectedRestaurant && selectedRestaurant.items.map((item: any, idx: number) => (
                <TouchableOpacity key={idx} style={styles.optionBtn} onPress={() => handleInput(item.name)}>
                  <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                    <Text style={styles.optionText}>{item.name} - Rs.{item.price}</Text>
                    <TouchableOpacity onPress={() => speakText(`${item.name}, price ${item.price} rupees`)}>
                      <Ionicons name="mic" size={20} color="#a26dcb" />
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              ))}
              {step === 3 && (
                <>
                  <TouchableOpacity style={[styles.optionBtn, {backgroundColor: '#e8f5e9', borderColor: '#27ae60'}]} onPress={() => handleInput('default')}>
                    <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                      <View style={{flex: 1}}>
                        <Text style={[styles.optionText, {color: '#27ae60'}]}>Default: {defaultAddress.label}</Text>
                        <Text style={styles.optionSubtext}>{defaultAddress.full}</Text>
                      </View>
                      <TouchableOpacity onPress={() => speakText(`Default address, ${defaultAddress.label}, ${defaultAddress.full}`)}>
                        <Ionicons name="mic" size={20} color="#27ae60" />
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                  {voiceAddresses.map((addr) => (
                    <TouchableOpacity key={addr.id} style={styles.optionBtn} onPress={() => handleInput(addr.id)}>
                      <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                        <View style={{flex: 1}}>
                          <Text style={styles.optionText}>{addr.id}: {addr.label}</Text>
                          <Text style={styles.optionSubtext}>{addr.full}</Text>
                        </View>
                        <TouchableOpacity onPress={() => speakText(`Address ${addr.id}, ${addr.label}, ${addr.full}`)}>
                          <Ionicons name="mic" size={20} color="#a26dcb" />
                        </TouchableOpacity>
                      </View>
                    </TouchableOpacity>
                  ))}
                </>
              )}
              {step === 4 && (
                <>
                  <TouchableOpacity style={styles.optionBtn} onPress={() => handleInput('cash')}>
                    <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                      <Text style={styles.optionText}>Cash on Delivery</Text>
                      <TouchableOpacity onPress={() => speakText('Cash on Delivery')}>
                        <Ionicons name="mic" size={20} color="#a26dcb" />
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.optionBtn} onPress={() => handleInput('card')}>
                    <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                      <Text style={styles.optionText}>Card</Text>
                      <TouchableOpacity onPress={() => speakText('Card')}>
                        <Ionicons name="mic" size={20} color="#a26dcb" />
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                </>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Notifications Sidebar */}
      <Modal
        animationType="none"
        transparent={true}
        visible={showNotifications}
        onRequestClose={() => setShowNotifications(false)}
      >
        <View style={styles.sidebarOverlay}>
          <TouchableOpacity 
            style={styles.overlayTouchable} 
            onPress={() => setShowNotifications(false)}
            activeOpacity={1}
          />
          <View style={styles.sidebar}>
            <View style={styles.sidebarHeader}>
              <Text style={styles.sidebarTitle}>{t('placedOrders')}</Text>
              <TouchableOpacity onPress={() => setShowNotifications(false)}>
                <Ionicons name="close" size={24} color="#a26dcb" />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.sidebarContent}>
              {orders.length === 0 ? (
                <View style={styles.emptyState}>
                  <Ionicons name="receipt-outline" size={48} color="#a26dcb" />
                  <Text style={styles.emptyText}>{t('noOrders')}</Text>
                  <Text style={styles.emptySubtext}>{t('orderHistory')}</Text>
                </View>
              ) : (
                orders.map((order) => (
                  <View key={order.id} style={styles.orderCard}>
                  <View style={styles.orderCardHeader}>
                    <Text style={styles.orderNumber}>{order.orderNumber}</Text>
                    <Text style={styles.orderTime}>{order.time}</Text>
                  </View>
                  <Text style={styles.orderRestaurant}>{order.restaurant}</Text>
                  <Text style={styles.orderItems}>{order.items}</Text>
                  <View style={styles.orderCardFooter}>
                    <Text style={styles.orderTotal}>{order.total}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: order.status === 'Confirmed' ? '#27ae60' : order.status === 'Placed' ? '#3498db' : '#f39c12' }]}>
                      <Text style={styles.statusText}>{order.status}</Text>
                    </View>
                  </View>
                  </View>
                ))
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff"
  },
  mainScroll: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#fff',
  },
  headerLeft: {
    flex: 1,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  greetingText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  langBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: '#f8f4fc',
    marginRight: 8,
  },
  langText: {
    color: '#a26dcb',
    fontSize: 14,
    fontWeight: 'bold',
  },
  notifBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f8f4fc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#e74c3c',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  sidebarOverlay: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  overlayTouchable: {
    flex: 1,
  },
  sidebar: {
    width: 320,
    backgroundColor: '#fff',
    height: '100%',
    paddingTop: 50,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: -2, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  sidebarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e1d5f0',
    backgroundColor: '#f8f4fc',
  },
  sidebarTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#a26dcb',
  },
  sidebarContent: {
    flex: 1,
    padding: 15,
  },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e1d5f0',
    elevation: 2,
    shadowColor: '#a26dcb',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  orderCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#a26dcb',
  },
  orderRestaurant: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  orderTime: {
    fontSize: 12,
    color: '#95a5a6',
  },
  orderItems: {
    fontSize: 14,
    color: '#6b4c93',
    marginBottom: 10,
  },
  orderCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  locationText: {
    color: '#6b4c93',
    fontSize: 14,
    fontWeight: '500',
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 56,
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchPlaceholder: {
    flex: 1,
    marginLeft: 12,
    color: "#95a5a6",
    fontSize: 16,
  },
  section: {
    marginBottom: 24,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    gap: 12,
  },
  categoryCard: {
    alignItems: 'center',
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    width: 100,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  categoryImg: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginBottom: 8,
  },
  categoryText: {
    color: "#2c3e50",
    fontSize: 13,
    fontWeight: "600",
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2c3e50",
  },
  popularContainer: {
    paddingHorizontal: 20,
    gap: 16,
  },
  popularCard: {
    width: 280,
    backgroundColor: '#fff',
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  popularImg: {
    width: '100%',
    height: 160,
  },
  popularBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.7)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  popularBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  popularInfo: {
    padding: 14,
  },
  popularName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
    flex: 1,
  },
  popularCuisine: {
    fontSize: 13,
    color: '#6b4c93',
    marginBottom: 10,
  },
  popularMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 13,
    color: '#6b4c93',
  },
  restaurantsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 14,
    gap: 12,
  },
  gridCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  gridImg: {
    width: '100%',
    height: 120,
  },
  gridBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.7)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 10,
    gap: 3,
  },
  gridBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  gridInfo: {
    padding: 12,
  },
  gridName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
  },
  gridCuisine: {
    fontSize: 12,
    color: '#6b4c93',
    marginBottom: 8,
  },
  gridFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  gridMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  gridMetaText: {
    fontSize: 11,
    color: '#6b4c93',
  },
  gridFee: {
    fontSize: 12,
    color: '#27ae60',
    fontWeight: 'bold',
  },
  deliveryFee: {
    fontSize: 13,
    color: "#27ae60",
    fontWeight: "bold",
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: "100%",
    flexDirection: "row",
    backgroundColor: "#a26dcb",
    alignItems: "center",
    justifyContent: "space-around",
    height: 62,
    paddingBottom: 4,
    zIndex: 10
  },
  navItem: {
    alignItems: "center"
  },
  navLabel: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 2
  },
  cartButton: {
    backgroundColor: "#a26dcb",
    width: 84,
    height: 84,
    borderRadius: 42,
    justifyContent: "center",
    alignItems: "center",
    marginTop: -34,
    elevation: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#a26dcb',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#95a5a6',
    marginTop: 8,
    textAlign: 'center',
  },
  voiceModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  voiceModalCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 30,
    width: '90%',
    maxHeight: '80%',
    alignItems: 'center',
  },
  closeBtn: {
    position: 'absolute',
    top: 15,
    right: 15,
    padding: 5,
  },
  stepIndicator: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },
  stepDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#e0e0e0',
  },
  stepDotActive: {
    backgroundColor: '#a26dcb',
    width: 30,
  },
  voiceModalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 15,
    marginBottom: 20,
  },
  voiceInput: {
    width: '100%',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    fontSize: 18,
    borderWidth: 2,
    borderColor: '#a26dcb',
    textAlign: 'center',
    marginBottom: 20,
  },

  optionsList: {
    width: '100%',
    maxHeight: 300,
  },
  optionBtn: {
    backgroundColor: '#f8f4fc',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#a26dcb',
  },
  optionText: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '500',
  },
  optionSubtext: {
    fontSize: 12,
    color: '#6c757d',
    marginTop: 4,
  },
  totalPriceBox: {
    backgroundColor: '#fff3cd',
    borderWidth: 2,
    borderColor: '#ffc107',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    alignItems: 'center',
  },
  totalPriceLabel: {
    fontSize: 14,
    color: '#856404',
    fontWeight: '600',
    marginBottom: 5,
  },
  totalPriceValue: {
    fontSize: 28,
    color: '#856404',
    fontWeight: 'bold',
  },
});
