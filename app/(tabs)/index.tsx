import React from 'react';
import { View, Text, TextInput, Image, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome } from '@expo/vector-icons';

const categories = [
  { label: "BBQ", img: "https://i.imgur.com/4KeKvtH.png" },
  { label: "Chinese", img: "https://i.imgur.com/Uz4mo8t.png" },
  { label: "Noodles", img: "https://i.imgur.com/gUv89cR.png" },
  { label: "Pasta", img: "https://i.imgur.com/3191b7a.png" }
];

const restaurants = [
  {
    title: "Broadway Pizza",
    subtitle: "15-25-min",
    img: "https://i.imgur.com/ro9guwF.png",
    rating: "5.0",
    popular: true
  },
  {
    title: "Yellow Taxi Pizza",
    subtitle: "15-25-min",
    img: "https://i.imgur.com/XjpsyYw.png",
    rating: "5.0",
    popular: false
  },
  {
    title: "Burger Lab",
    subtitle: "20-30-min",
    img: "https://i.imgur.com/gy0oCvG.png",
    rating: "4.8",
    popular: false
  },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="location-sharp" size={22} color="#8e44ad"/>
          <View>
            <Text style={styles.locationText}>Your location</Text>
            <Text style={styles.homeText}>Home</Text>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={22} color="#a26dcb" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search sushi, rolls, malai boti"
            placeholderTextColor="#a26dcb"
          />
          <Ionicons name="mic-outline" size={22} color="#a26dcb" />
        </View>

        {/* Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
          {categories.map((cat, idx) => (
            <View key={cat.label} style={styles.categoryItem}>
              <Image source={{ uri: cat.img }} style={styles.categoryImg} />
              <Text style={styles.categoryText}>{cat.label}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Popular Restaurant */}
        <Text style={styles.sectionTitle}>Popular Restaurant</Text>
        <TouchableOpacity style={styles.restaurantCard}>
          <Image source={{ uri: restaurants[0].img }} style={styles.restaurantImg} />
          <View style={styles.cardContent}>
            <Text style={styles.restaurantTitle}>{restaurants[0].title}</Text>
            <View style={styles.row}>
              <Text style={styles.restaurantSubtitle}>{restaurants[0].subtitle}</Text>
              <View style={styles.ratingView}>
                <FontAwesome name="star" size={16} color="#F6B100" />
                <Text style={styles.ratingText}>{restaurants[0].rating}</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {/* All Restaurants */}
        <Text style={styles.sectionTitle}>All Restaurants</Text>
        <ScrollView style={{flex: 1}}>
          {restaurants.slice(1).map((res, idx) => (
            <TouchableOpacity key={res.title} style={styles.restaurantCard}>
              <Image source={{ uri: res.img }} style={styles.restaurantImg} />
              <View style={styles.cardContent}>
                <Text style={styles.restaurantTitle}>{res.title}</Text>
                <View style={styles.row}>
                  <Text style={styles.restaurantSubtitle}>{res.subtitle}</Text>
                  <View style={styles.ratingView}>
                    <FontAwesome name="star" size={16} color="#F6B100" />
                    <Text style={styles.ratingText}>{res.rating}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home" size={28} color="#fff" />
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cartButton}>
          <MaterialIcons name="shopping-cart" size={32} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="person" size={28} color="#fff" />
          <Text style={styles.navLabel}>Account</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff"
  },
  container: {
    flex: 1,
    padding: 18,
    paddingBottom: 88,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  locationText: {
    color: '#a26dcb',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
  },
  homeText: {
    color: '#0c092c',
    fontWeight: 'bold',
    fontSize: 19,
    marginLeft: 4,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f6eef7",
    borderRadius: 22,
    paddingHorizontal: 12,
    height: 42,
    marginVertical: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    color: "#a26dcb",
    fontSize: 16,
    fontWeight: "500",
  },
  categoryScroll: {
    flexGrow: 0,
    marginTop: 5,
    marginBottom: 18,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 18,
    backgroundColor: "#fff",
    borderRadius: 16,
    elevation: 2,
    shadowColor: "#b7a7c8",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    padding: 10,
    width: 80,
  },
  categoryImg: {
    width: 46,
    height: 46,
    borderRadius: 23,
    marginBottom: 5,
  },
  categoryText: {
    color: "#a26dcb",
    fontSize: 14,
    fontWeight: "500"
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 4,
    marginTop: 10,
    color: "#19114b"
  },
  restaurantCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#fff",
    borderRadius: 8,
    elevation: 2,
    shadowColor: "#afacbe",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: .18,
    shadowRadius: 5,
    marginBottom: 16,
    marginTop: 4,
    overflow: 'hidden'
  },
  restaurantImg: {
    width: 112,
    height: 76,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8
  },
  cardContent: {
    flex: 1,
    justifyContent: "center",
    paddingLeft: 13,
    paddingRight: 6,
    paddingTop: 8
  },
  restaurantTitle: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#23223b"
  },
  restaurantSubtitle: {
    fontSize: 13,
    color: "#393a59",
    flex: 1
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    marginBottom: 8
  },
  ratingView: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 18
  },
  ratingText: {
    fontWeight: "bold",
    color: "#F6B100",
    marginLeft: 4,
    fontSize: 15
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
    height: 66,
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
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    marginTop: -22,
    elevation: 5
  }
});
