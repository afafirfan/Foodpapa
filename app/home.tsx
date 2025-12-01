import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView, Modal } from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCart } from './CartContext';
import { useOrders } from './OrderContext';
import { useAuth } from './AuthContext';
import { useMagnify } from './MagnifyContext';
import { useLanguage } from './LanguageContext';
import { useTracking } from './TrackingContext';
import { TrackableButton } from '../components/TrackableButton';
import { categories, getPopularRestaurants, getAllRestaurants, translateText } from './restaurantData';



export default function HomeScreen() {
  const popularRestaurants = getPopularRestaurants();
  const allRestaurants = getAllRestaurants();
  const router = useRouter();
  const [showNotifications, setShowNotifications] = useState(false);
  const { getCartCount } = useCart();
  const { orders } = useOrders();
  const { user } = useAuth();
  const { isMagnified, toggleMagnify, textScale } = useMagnify();
  const { language, toggleLanguage, t } = useLanguage();
  const { trackClick, trackNavigation } = useTracking();

  const handleRestaurantClick = (restaurant: any) => {
    trackNavigation('home', 'restaurant');
    router.push(`/restaurant?id=${restaurant.id}`);
  };

  const handleMagnifyToggle = () => {
    trackClick('magnify_button', isMagnified ? 'Magnify Off' : 'Magnify On', 'home', undefined, undefined, { is_magnified: !isMagnified });
    toggleMagnify();
  };

  const handleLanguageToggle = () => {
    trackClick('language_toggle', `Switch to ${language === 'en' ? 'Urdu' : 'English'}`, 'home', undefined, undefined, { from_language: language, to_language: language === 'en' ? 'ur' : 'en' });
    toggleLanguage();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.mainScroll} showsVerticalScrollIndicator={false}>
        {/* Header: Location/Notif */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.locationRow}>
              <Ionicons name="location-sharp" size={20} color="#a26dcb"/>
              <Text style={[styles.locationText, { fontSize: 14 * textScale }]}>{t('location')}</Text>
            </View>
            <Text style={[styles.greetingText, { fontSize: 24 * textScale }]}>{t('hi')}, {user?.username || 'User'}! 👋</Text>
          </View>
          <TrackableButton 
            style={styles.langBtn} 
            onPress={handleLanguageToggle}
            elementId="language_toggle"
            elementLabel={`Switch to ${language === 'en' ? 'Urdu' : 'English'}`}
            screenName="home"
          >
            <Text style={styles.langText}>{language === 'en' ? 'اردو' : 'EN'}</Text>
          </TrackableButton>
          <TrackableButton 
            style={styles.notifBtn} 
            onPress={() => setShowNotifications(true)}
            elementId="notification_button"
            elementLabel="Open Notifications"
            screenName="home"
          >
            <Ionicons name="notifications" size={24} color="#a26dcb" />
            {orders.length > 0 && (
              <View style={styles.notificationBadge}>
                <Text style={[styles.badgeText, { fontSize: 12 * textScale }]}>{orders.length}</Text>
              </View>
            )}
          </TrackableButton>
        </View>

        {/* Search Bar */}
        <TrackableButton 
          style={styles.searchContainer} 
          onPress={() => {
            trackNavigation('home', 'search');
            router.push('/search');
          }}
          elementId="search_bar"
          elementLabel="Search"
          screenName="home"
        >
          <Ionicons name="search" size={24} color="#a26dcb" />
          <Text style={[styles.searchPlaceholder, { fontSize: 16 * textScale }]}>{t('search')}</Text>
          <Ionicons name="mic" size={24} color="#a26dcb" />
        </TrackableButton>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontSize: 22 * textScale }]}>{t('categories')}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContainer}>
            {categories.map((cat) => (
              <TrackableButton 
                key={cat.label} 
                style={styles.categoryCard}
                elementId={`category_${cat.label.toLowerCase()}`}
                elementLabel={cat.label}
                screenName="home"
                metadata={{ category: cat.label }}
              >
                <Image source={{ uri: cat.img }} style={styles.categoryImg} />
                <Text style={[styles.categoryText, { fontSize: 13 * textScale }]}>{translateText(cat.label, language)}</Text>
              </TrackableButton>
            ))}
          </ScrollView>
        </View>

        {/* Popular Restaurants */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { fontSize: 22 * textScale }]}>{t('popular')}</Text>
            <TouchableOpacity>
              <Text style={[styles.seeAllText, { fontSize: 14 * textScale }]}>{t('seeAll')}</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.popularContainer}>
            {popularRestaurants.map((restaurant) => (
              <TrackableButton 
                key={restaurant.id} 
                style={styles.popularCard} 
                onPress={() => handleRestaurantClick(restaurant)}
                elementId={`restaurant_popular_${restaurant.id}`}
                elementLabel={restaurant.name}
                screenName="home"
                metadata={{ restaurant_id: restaurant.id, restaurant_name: restaurant.name, is_popular: true }}
              >
                <Image source={{ uri: restaurant.img }} style={styles.popularImg} />
                <View style={styles.popularBadge}>
                  <FontAwesome name="star" size={12} color="#fff" />
                  <Text style={[styles.popularBadgeText, { fontSize: 12 * textScale }]}>{restaurant.rating}</Text>
                </View>
                <View style={styles.popularInfo}>
                  <Text style={[styles.popularName, { fontSize: 18 * textScale }]} numberOfLines={1}>{translateText(restaurant.name, language)}</Text>
                  <Text style={[styles.popularCuisine, { fontSize: 13 * textScale }]} numberOfLines={1}>{restaurant.cuisine.split(' • ').map(c => translateText(c.trim(), language)).join(' • ')}</Text>
                  <View style={styles.popularMeta}>
                    <View style={styles.metaItem}>
                      <Ionicons name="time-outline" size={14} color="#6b4c93" />
                      <Text style={[styles.metaText, { fontSize: 13 * textScale }]}>{restaurant.deliveryTime}</Text>
                    </View>
                    <Text style={[styles.deliveryFee, { fontSize: 13 * textScale }]}>{restaurant.deliveryFee}</Text>
                  </View>
                </View>
              </TrackableButton>
            ))}
          </ScrollView>
        </View>

        {/* All Restaurants */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontSize: 22 * textScale }]}>{t('allRestaurants')}</Text>
          <View style={styles.restaurantsGrid}>
            {allRestaurants.map((restaurant) => (
              <TrackableButton 
                key={restaurant.id} 
                style={styles.gridCard} 
                onPress={() => handleRestaurantClick(restaurant)}
                elementId={`restaurant_grid_${restaurant.id}`}
                elementLabel={restaurant.name}
                screenName="home"
                metadata={{ restaurant_id: restaurant.id, restaurant_name: restaurant.name, is_popular: false }}
              >
                <Image source={{ uri: restaurant.img }} style={styles.gridImg} />
                <View style={styles.gridBadge}>
                  <FontAwesome name="star" size={10} color="#fff" />
                  <Text style={[styles.gridBadgeText, { fontSize: 11 * textScale }]}>{restaurant.rating}</Text>
                </View>
                <View style={styles.gridInfo}>
                  <Text style={[styles.gridName, { fontSize: 15 * textScale }]} numberOfLines={1}>{translateText(restaurant.name, language)}</Text>
                  <Text style={[styles.gridCuisine, { fontSize: 12 * textScale }]} numberOfLines={1}>{restaurant.cuisine.split(' • ').map(c => translateText(c.trim(), language)).join(' • ')}</Text>
                  <View style={styles.gridFooter}>
                    <View style={styles.gridMeta}>
                      <Ionicons name="time-outline" size={12} color="#6b4c93" />
                      <Text style={[styles.gridMetaText, { fontSize: 11 * textScale }]}>{restaurant.deliveryTime}</Text>
                    </View>
                    <Text style={[styles.gridFee, { fontSize: 12 * textScale }]}>{restaurant.deliveryFee}</Text>
                  </View>
                </View>
              </TrackableButton>
            ))}
          </View>
        </View>

        <View style={{height: 20}} />
      </ScrollView>

      {/* Magnify Button */}
      <TrackableButton 
        style={styles.magnifyBtn} 
        onPress={handleMagnifyToggle}
        elementId="magnify_button"
        elementLabel={isMagnified ? 'Magnify Off' : 'Magnify On'}
        screenName="home"
        metadata={{ is_magnified: isMagnified }}
      >
        <MaterialCommunityIcons name={isMagnified ? "magnify-minus" : "magnify-plus"} size={64} color="#fff" />
      </TrackableButton>

      {/* Bottom Navigation */}
      <View style={styles.bottomBar}>
        <TrackableButton 
          style={styles.navItem}
          elementId="nav_home"
          elementLabel="Home"
          screenName="home"
        >
          <Ionicons name="home" size={36} color="#fff" />
          <Text style={[styles.navLabel, { fontSize: 13 * textScale }]}>{t('home')}</Text>
        </TrackableButton>
        <TrackableButton 
          style={styles.cartButton} 
          onPress={() => {
            trackNavigation('home', 'cart');
            router.push('/cart');
          }}
          elementId="nav_cart"
          elementLabel="Cart"
          screenName="home"
        >
          <MaterialCommunityIcons name="cart-outline" size={56} color="#fff" />
        </TrackableButton>
        <TrackableButton 
          style={styles.navItem} 
          onPress={() => {
            trackNavigation('home', 'account');
            router.push('/account');
          }}
          elementId="nav_account"
          elementLabel="Account"
          screenName="home"
        >
          <Ionicons name="person" size={36} color="#fff" />
          <Text style={[styles.navLabel, { fontSize: 13 * textScale }]}>{t('account')}</Text>
        </TrackableButton>
      </View>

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
              <Text style={[styles.sidebarTitle, { fontSize: 20 * textScale }]}>{t('placedOrders')}</Text>
              <TouchableOpacity onPress={() => setShowNotifications(false)}>
                <Ionicons name="close" size={24} color="#a26dcb" />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.sidebarContent}>
              {orders.length === 0 ? (
                <View style={styles.emptyState}>
                  <Ionicons name="receipt-outline" size={48} color="#a26dcb" />
                  <Text style={[styles.emptyText, { fontSize: 18 * textScale }]}>{t('noOrders')}</Text>
                  <Text style={[styles.emptySubtext, { fontSize: 14 * textScale }]}>{t('orderHistory')}</Text>
                </View>
              ) : (
                orders.map((order) => (
                  <View key={order.id} style={styles.orderCard}>
                  <View style={styles.orderCardHeader}>
                    <Text style={[styles.orderNumber, { fontSize: 14 * textScale }]}>{order.orderNumber}</Text>
                    <Text style={[styles.orderTime, { fontSize: 12 * textScale }]}>{order.time}</Text>
                  </View>
                  <Text style={[styles.orderRestaurant, { fontSize: 16 * textScale }]}>{order.restaurant}</Text>
                  <Text style={[styles.orderItems, { fontSize: 14 * textScale }]}>{order.items}</Text>
                  <View style={styles.orderCardFooter}>
                    <Text style={[styles.orderTotal, { fontSize: 16 * textScale }]}>{order.total}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: order.status === 'Confirmed' ? '#27ae60' : order.status === 'Placed' ? '#3498db' : '#f39c12' }]}>
                      <Text style={[styles.statusText, { fontSize: 11 * textScale }]}>{order.status}</Text>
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  seeAllText: {
    color: '#a26dcb',
    fontSize: 14,
    fontWeight: '600',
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
    paddingHorizontal: 20,
    marginBottom: 16,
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
    marginBottom: 4,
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
  magnifyBtn: {
    position: 'absolute',
    bottom: 80,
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
