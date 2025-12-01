import React, { useState } from 'react';
import { View, Text, TextInput, Image, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { Ionicons, FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const categories = [
  { label: "BBQ", img: "https://picsum.photos/44/44?random=1" },
  { label: "Chinese", img: "https://picsum.photos/44/44?random=2" },
  { label: "Noodles", img: "https://picsum.photos/44/44?random=3" },
  { label: "Pasta", img: "https://picsum.photos/44/44?random=4" }
];

const allRestaurants = [
  { id: 1, name: "Kolachi Restaurant", cuisine: "Pakistani • BBQ", deliveryTime: "25-35 min", img: "https://picsum.photos/300/200?random=10", rating: 4.6 },
  { id: 2, name: "Cafe Flo", cuisine: "Continental • Italian", deliveryTime: "30-40 min", img: "https://picsum.photos/300/200?random=11", rating: 4.4 },
  { id: 3, name: "Xander's", cuisine: "Fast Food • Burgers", deliveryTime: "20-30 min", img: "https://picsum.photos/300/200?random=12", rating: 4.5 },
  { id: 4, name: "Student Biryani", cuisine: "Pakistani • Biryani", deliveryTime: "20-30 min", img: "https://picsum.photos/300/200?random=20", rating: 4.3 },
  { id: 5, name: "Karachi Broast", cuisine: "Fast Food • Chicken", deliveryTime: "15-25 min", img: "https://picsum.photos/300/200?random=21", rating: 4.2 },
  { id: 6, name: "Pizza Point", cuisine: "Italian • Pizza", deliveryTime: "25-35 min", img: "https://picsum.photos/300/200?random=23", rating: 4.1 }
];

const allProducts = [
  { name: "Small Pan Pizza", restaurant: "Broadway Pizza", restaurantId: 1, price: 500, img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=100&h=100&fit=crop" },
  { name: "Medium Pan Pizza", restaurant: "Broadway Pizza", restaurantId: 1, price: 750, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=100&h=100&fit=crop" },
  { name: "Margherita Pizza", restaurant: "Yellow Taxi Pizza", restaurantId: 2, price: 600, img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=100&h=100&fit=crop" },
  { name: "Classic Burger", restaurant: "Burger Lab", restaurantId: 3, price: 450, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&h=100&fit=crop" },
  { name: "Chicken Biryani", restaurant: "Student Biryani", restaurantId: 4, price: 400, img: "https://picsum.photos/100/100?random=30" },
  { name: "BBQ Platter", restaurant: "Bundoo Khan", restaurantId: 9, price: 1200, img: "https://picsum.photos/100/100?random=34" }
];

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleVoiceSearch = () => {
    Alert.alert("Voice Search", "Voice search functionality would be implemented here", [{ text: "OK" }]);
  };

  const filteredRestaurants = allRestaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCategories = categories.filter(category =>
    category.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredProducts = allProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.restaurant.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#a26dcb" />
        </TouchableOpacity>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#a26dcb" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search restaurants, food..."
            placeholderTextColor="#a26dcb"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
          />
          <TouchableOpacity onPress={handleVoiceSearch}>
            <Ionicons name="mic-outline" size={20} color="#a26dcb" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content}>
        {/* Categories */}
        {filteredCategories.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Categories</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
              {filteredCategories.map((cat) => (
                <TouchableOpacity key={cat.label} style={styles.categoryItem}>
                  <Image source={{ uri: cat.img }} style={styles.categoryImg} />
                  <Text style={styles.categoryText}>{cat.label}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        )}

        {/* Restaurants */}
        {filteredRestaurants.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Restaurants</Text>
            {filteredRestaurants.map((restaurant) => (
              <TouchableOpacity key={restaurant.id} style={styles.restaurantCard} onPress={() => router.push(`/restaurant?id=${restaurant.id}`)}>
                <Image source={{ uri: restaurant.img }} style={styles.restaurantImg} />
                <View style={styles.cardContent}>
                  <Text style={styles.restaurantTitle}>{restaurant.name}</Text>
                  <Text style={styles.restaurantCuisine}>{restaurant.cuisine}</Text>
                  <View style={styles.row}>
                    <Text style={styles.deliveryTime}>{restaurant.deliveryTime}</Text>
                    <View style={styles.ratingView}>
                      <FontAwesome name="star" size={14} color="#F6B100" />
                      <Text style={styles.ratingText}>{restaurant.rating}</Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </>
        )}

        {/* Products */}
        {filteredProducts.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Products</Text>
            {filteredProducts.map((product, index) => (
              <TouchableOpacity key={index} style={styles.productCard}>
                <Image source={{ uri: product.img }} style={styles.productImg} />
                <View style={styles.productContent}>
                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.productRestaurant}>{product.restaurant}</Text>
                  <Text style={styles.productPrice}>Rs.{product.price}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </>
        )}

        {/* No Results */}
        {searchQuery && filteredRestaurants.length === 0 && filteredCategories.length === 0 && filteredProducts.length === 0 && (
          <View style={styles.noResults}>
            <Ionicons name="search-outline" size={48} color="#a26dcb" />
            <Text style={styles.noResultsText}>No results found</Text>
            <Text style={styles.noResultsSubtext}>Try searching for something else</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e1d5f0',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f6eef7',
    borderRadius: 20,
    paddingHorizontal: 12,
    height: 40,
    marginLeft: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    color: '#a26dcb',
    fontSize: 16,
  },
  content: { flex: 1, padding: 16 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#19114b',
    marginBottom: 12,
    marginTop: 8,
  },
  categoryScroll: { marginBottom: 20 },
  categoryItem: {
    alignItems: 'center',
    marginRight: 15,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#b7a7c8',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    padding: 10,
    width: 80,
  },
  categoryImg: { width: 40, height: 40, borderRadius: 20, marginBottom: 6 },
  categoryText: { color: '#a26dcb', fontSize: 12, fontWeight: '600' },
  restaurantCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#a26dcb',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 12,
    overflow: 'hidden',
  },
  restaurantImg: { width: 80, height: 80, borderTopLeftRadius: 8, borderBottomLeftRadius: 8 },
  cardContent: { flex: 1, padding: 12, justifyContent: 'center' },
  restaurantTitle: { fontSize: 16, fontWeight: 'bold', color: '#2c3e50', marginBottom: 4 },
  restaurantCuisine: { fontSize: 14, color: '#6b4c93', marginBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  deliveryTime: { fontSize: 12, color: '#95a5a6' },
  ratingView: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { fontSize: 12, fontWeight: 'bold', color: '#F6B100', marginLeft: 4 },
  productCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    elevation: 2,
    shadowColor: '#a26dcb',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  productImg: { width: 60, height: 60, borderRadius: 8, marginRight: 12 },
  productContent: { flex: 1, justifyContent: 'center' },
  productName: { fontSize: 16, fontWeight: 'bold', color: '#2c3e50', marginBottom: 4 },
  productRestaurant: { fontSize: 14, color: '#6b4c93', marginBottom: 4 },
  productPrice: { fontSize: 14, fontWeight: 'bold', color: '#27ae60' },
  noResults: { alignItems: 'center', justifyContent: 'center', paddingVertical: 60 },
  noResultsText: { fontSize: 18, fontWeight: 'bold', color: '#a26dcb', marginTop: 16 },
  noResultsSubtext: { fontSize: 14, color: '#95a5a6', marginTop: 8, textAlign: 'center' },
});