import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons, FontAwesome } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useCart } from './CartContext';
import { useUserMode } from './UserModeContext';
import { useMagnify } from './MagnifyContext';
import { SpeakButton } from './SpeakButton';
import { useTracking } from './TrackingContext';
import { TrackableButton } from '../components/TrackableButton';
import { getRestaurantById, translateText } from './restaurantData';
import { useLanguage } from './LanguageContext';

export default function RestaurantScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const restaurantData = getRestaurantById(Number(id));
  const { addToCart, getCartCount } = useCart();
  const { userMode } = useUserMode();
  const { isMagnified, toggleMagnify, textScale } = useMagnify();
  const { language, t } = useLanguage();
  const { trackClick, trackNavigation } = useTracking();
  
  if (!restaurantData) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <Text>{t('error')}</Text>
          <TouchableOpacity onPress={() => router.back()} style={{marginTop: 20}}>
            <Text style={{color: '#a26dcb', fontSize: 16}}>{t('back')}</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }
  
  const menuByCategory = restaurantData.menu.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, typeof restaurantData.menu>);
  
  const menuCategories = Object.keys(menuByCategory);
  const [selectedTab, setSelectedTab] = useState(menuCategories[0]);
  
  const handleAddToCart = (item) => {
    trackClick(`add_to_cart_${item.name}`, `Add ${item.name}`, 'restaurant', undefined, undefined, {
      restaurant_id: id,
      restaurant_name: restaurantData.name,
      item_name: item.name,
      item_price: item.price,
      category: item.category
    });
    
    addToCart({
      id: `${restaurantData.name}-${item.name}-${Date.now()}`,
      name: item.name,
      price: item.price,
      img: item.img,
      restaurant: restaurantData.name,
      restaurantId: id as string
    });
    
    alert(`${translateText(item.name, language)} ${t('addToCart')}!`);
  };

  const handleTabChange = (category: string) => {
    trackClick(`category_tab_${category}`, `Switch to ${category}`, 'restaurant', undefined, undefined, {
      restaurant_id: id,
      category: category
    });
    setSelectedTab(category);
  };

  const renderContent = () => (
    <>
      <View>
        <Image source={{ uri: restaurantData.img }} style={styles.banner} />
        <TrackableButton 
          style={styles.backBtn} 
          onPress={() => {
            trackNavigation('restaurant', 'home');
            if (userMode === 'disabled') router.push('/home-disabled');
            else if (userMode === 'illiterate') router.push('/home-illiterate');
            else router.push('/home');
          }}
          elementId="back_button"
          elementLabel="Back to Home"
          screenName="restaurant"
        >
          <Ionicons name="arrow-back-circle" size={48} color="#a26dcb" />
        </TrackableButton>
      </View>

      <View style={styles.infoCard}>
        <Text style={[styles.resTitle, userMode === 'normal' && { fontSize: 21 * textScale }]}>{translateText(restaurantData.name, language)}</Text>
        <View style={styles.rowBetween}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="time-outline" size={17} color="#5e5c63" />
            <Text style={[styles.timeText, userMode === 'normal' && { fontSize: 13 * textScale }]}>{restaurantData.deliveryTime}</Text>
          </View>
          <View style={styles.ratingView}>
            <FontAwesome name="star" size={16} color="#F6B100" />
            <Text style={[styles.ratingText, userMode === 'normal' && { fontSize: 15 * textScale }]}>{restaurantData.rating}</Text>
          </View>
        </View>
        <Text style={[styles.typeText, userMode === 'normal' && { fontSize: 15 * textScale }]}>{restaurantData.cuisine.split(' • ').map(c => translateText(c.trim(), language)).join(' • ')}</Text>

        <View style={styles.tabsRow}>
          {menuCategories.map(category => (
            <TrackableButton 
              key={category} 
              onPress={() => handleTabChange(category)}
              elementId={`tab_${category}`}
              elementLabel={category}
              screenName="restaurant"
              metadata={{ restaurant_id: id, category }}
            >
              <Text style={[styles.tabBtn, selectedTab === category && styles.tabBtnActive, userMode === 'normal' && { fontSize: 15 * textScale }]}>{translateText(category, language)}</Text>
            </TrackableButton>
          ))}
        </View>
      </View>

      <View style={styles.lowerTabContainer}>
        {menuCategories.map(category => (
          <TrackableButton
            key={category}
            onPress={() => handleTabChange(category)}
            style={[styles.lowerTab, selectedTab === category && styles.activeLowerTab]}
            elementId={`lower_tab_${category}`}
            elementLabel={category}
            screenName="restaurant"
            metadata={{ restaurant_id: id, category }}
          >
            <Text style={[styles.lowerTabText, selectedTab === category && styles.activeLowerTabText, userMode === 'normal' && { fontSize: 15 * textScale }]}>{translateText(category, language)}</Text>
          </TrackableButton>
        ))}
      </View>

      <View style={styles.foodGrid}>
        {menuByCategory[selectedTab]?.length === 0 ? (
          <Text style={[{ color: '#a6a4a9', margin: 20 }, userMode === 'normal' && { fontSize: 14 * textScale }]}>{t('emptyCart')}</Text>
        ) : menuByCategory[selectedTab]?.map(item => (
          <View key={item.name} style={styles.foodCard}>
            <Image source={{ uri: item.img }} style={styles.foodImg} />
            <View style={{ flex: 1, paddingLeft: 8 }}>
              <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4}}>
                <Text style={[styles.foodName, userMode === 'normal' && { fontSize: 15 * textScale }]} numberOfLines={2}>{translateText(item.name, language)}</Text>
                {userMode === 'illiterate' && <SpeakButton text={translateText(item.name, language)} size={18} />}
              </View>
              <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                <Text style={[styles.foodPrice, userMode === 'normal' && { fontSize: 15 * textScale }]}>Rs.{item.price}</Text>
                {userMode === 'illiterate' && <SpeakButton text={`Price ${item.price} rupees`} size={16} />}
              </View>
            </View>
            <TrackableButton 
              style={styles.addBtn} 
              onPress={() => handleAddToCart(item)}
              elementId={`add_item_${item.name}`}
              elementLabel={`Add ${item.name}`}
              screenName="restaurant"
              metadata={{ restaurant_id: id, item_name: item.name, price: item.price, category: item.category }}
            >
              <Ionicons name="add-circle-outline" size={28} color="#a26dcb" />
            </TrackableButton>
          </View>
        ))}
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={{ flex: 1 }}>
        {renderContent()}
      </ScrollView>

      {userMode === 'normal' && (
        <TrackableButton 
          style={styles.magnifyBtn} 
          onPress={toggleMagnify}
          elementId="magnify_button"
          elementLabel={isMagnified ? 'Magnify Off' : 'Magnify On'}
          screenName="restaurant"
          metadata={{ is_magnified: isMagnified }}
        >
          <Ionicons name={isMagnified ? "contract" : "expand"} size={60} color="#fff" />
        </TrackableButton>
      )}

      <TrackableButton 
        style={styles.cartBtn} 
        onPress={() => {
          trackNavigation('restaurant', 'cart');
          router.push('/cart');
        }}
        elementId="cart_button"
        elementLabel="Go to Cart"
        screenName="restaurant"
        metadata={{ cart_count: getCartCount() }}
      >
        <Text style={[styles.cartText, userMode === 'normal' && { fontSize: 18 * textScale }]}>{t('cart').toUpperCase()} ({getCartCount()})</Text>
      </TrackableButton>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff"
  },
  banner: {
    width: "100%",
    height: 170,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  backBtn: {
    position: 'absolute',
    top: 10,
    left: 8,
    zIndex: 10,
  },
  infoCard: {
    backgroundColor: "#fff",
    elevation: 4,
    shadowColor: "#b7aaba",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.11,
    shadowRadius: 10,
    borderRadius: 10,
    marginTop: -40,
    marginHorizontal: 16,
    padding: 16,
    zIndex: 2
  },
  resTitle: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#231e2c"
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 6,
    marginBottom: 4,
  },
  timeText: {
    marginLeft: 6,
    color: "#726781",
    fontWeight: "500",
    fontSize: 13
  },
  ratingView: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 7,
    paddingVertical: 2,
    paddingHorizontal: 7,
    elevation: 1
  },
  ratingText: {
    fontWeight: "bold",
    color: "#F6B100",
    marginLeft: 4,
    fontSize: 15
  },
  typeText: {
    color: "#a26dcb",
    fontSize: 15,
    marginTop: 6,
    marginBottom: 4
  },
  tabsRow: {
    flexDirection: "row",
    marginTop: 8
  },
  tabBtn: {
    borderRadius: 11,
    backgroundColor: "#f6eef7",
    color: "#a26dcb",
    paddingHorizontal: 18,
    paddingVertical: 5,
    fontSize: 15,
    fontWeight: '600',
    marginRight: 10,
    overflow: "hidden"
  },
  tabBtnActive: {
    backgroundColor: "#d5aff7",
    color: "#7d31b5",
    fontWeight: 'bold',
    borderColor: "#a26dcb",
    borderWidth: 1
  },
  lowerTabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 14,
    marginVertical: 15
  },
  lowerTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 7,
    borderBottomWidth: 2,
    borderBottomColor: '#e4d3f7',
    marginRight: 12
  },
  activeLowerTab: {
    borderBottomColor: "#a26dcb"
  },
  lowerTabText: {
    color: "#a26dcb",
    fontWeight: "600",
    fontSize: 15
  },
  activeLowerTabText: {
    color: "#7d31b5"
  },
  foodGrid: {
    paddingBottom: 20,
  },
  foodCard: {
    backgroundColor: "#fff",
    borderWidth: 1.2,
    borderColor: "#dcbcf9",
    borderRadius: 13,
    padding: 12,
    marginVertical: 6,
    marginHorizontal: 16,
    alignItems: "center",
    flexDirection: "row",
    elevation: 2,
    shadowColor: "#c19de7",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  foodImg: {
    width: 54,
    height: 54,
    marginRight: 5,
    borderRadius: 27,
    backgroundColor: "#f4e2fb"
  },
  foodName: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#292330",
    flex: 1,
    marginRight: 4,
  },
  foodPrice: {
    fontSize: 15,
    fontWeight: "600",
    color: "#8b68ad"
  },
  addBtn: {
    marginLeft: 8,
    padding: 4,
  },
  cartBtn: {
    backgroundColor: '#a26dcb',
    borderRadius: 18,
    margin: 18,
    marginBottom: 16,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 13
  },
  cartText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
    letterSpacing: 2
  },
  magnifyBtn: {
    position: 'absolute',
    bottom: 90,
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
