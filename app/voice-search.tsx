import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Alert, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCart } from './CartContext';
import { useOrders } from './OrderContext';

const mockFoodItems = [
  { name: "Chicken Biryani", restaurant: "Student Biryani", price: 400, id: "1" },
  { name: "Beef Burger", restaurant: "Burger Lab", price: 550, id: "2" },
  { name: "Margherita Pizza", restaurant: "Pizza Point", price: 600, id: "3" },
  { name: "Chicken Karahi", restaurant: "Shinwari Restaurant", price: 800, id: "4" },
  { name: "BBQ Platter", restaurant: "Kolachi Restaurant", price: 1200, id: "5" },
  { name: "Fried Rice", restaurant: "Chinese Kitchen", price: 350, id: "6" },
];

export default function VoiceSearchScreen() {
  const [isListening, setIsListening] = useState(false);
  const [searchResult, setSearchResult] = useState(null);
  const [pulseAnim] = useState(new Animated.Value(1));
  const router = useRouter();
  const { addToCart } = useCart();
  const { addOrder } = useOrders();

  useEffect(() => {
    if (isListening) {
      startPulseAnimation();
    } else {
      stopPulseAnimation();
    }
  }, [isListening]);

  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const stopPulseAnimation = () => {
    pulseAnim.stopAnimation();
    pulseAnim.setValue(1);
  };

  const simulateVoiceSearch = (query) => {
    // Simulate voice recognition and food search
    const lowerQuery = query.toLowerCase();
    const foundItem = mockFoodItems.find(item => 
      item.name.toLowerCase().includes(lowerQuery) ||
      lowerQuery.includes(item.name.toLowerCase().split(' ')[0])
    );
    
    if (foundItem) {
      setSearchResult(foundItem);
      return foundItem;
    }
    
    // If no exact match, return first item as fallback
    return mockFoodItems[0];
  };

  const handleVoiceSearch = () => {
    if (isListening) {
      // Stop listening and process result
      setIsListening(false);
      
      // Simulate voice input processing
      setTimeout(() => {
        // Mock voice inputs for demo
        const mockVoiceInputs = [
          "I want chicken biryani",
          "Order beef burger",
          "Get me pizza",
          "I need karahi",
          "BBQ platter please"
        ];
        
        const randomInput = mockVoiceInputs[Math.floor(Math.random() * mockVoiceInputs.length)];
        const result = simulateVoiceSearch(randomInput);
        
        Alert.alert(
          "Voice Recognized",
          `You said: "${randomInput}"\n\nFound: ${result.name} from ${result.restaurant}\nPrice: Rs.${result.price}`,
          [
            { text: "Cancel", style: "cancel" },
            { text: "Order Now", onPress: () => placeOrder(result) }
          ]
        );
      }, 2000);
    } else {
      // Start listening
      setIsListening(true);
      setSearchResult(null);
    }
  };

  const placeOrder = async (item) => {
    try {
      // Add to cart first
      addToCart({
        id: item.id,
        name: item.name,
        price: item.price,
        img: "https://picsum.photos/100/100?random=" + item.id,
        restaurant: item.restaurant,
        restaurantId: item.id
      });

      // Automatically place order
      await addOrder({
        restaurant: item.restaurant,
        items: `${item.name} x1`,
        total: `Rs.${item.price + 50}`, // Adding delivery fee
        status: 'Placed'
      });

      Alert.alert(
        "Order Placed!",
        `Your order for ${item.name} has been placed successfully!\n\nTotal: Rs.${item.price + 50} (including delivery)`,
        [
          { text: "View Orders", onPress: () => router.push('/home-disabled') },
          { text: "Order More", onPress: () => setSearchResult(null) }
        ]
      );
    } catch (error) {
      Alert.alert("Error", "Failed to place order. Please try again.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Voice Search</Text>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Voice Food Ordering</Text>
        <Text style={styles.subtitle}>
          {isListening ? "Listening... Speak now!" : "Tap the microphone and say what you want to order"}
        </Text>

        {/* Voice Button */}
        <Animated.View style={[styles.voiceButtonContainer, { transform: [{ scale: pulseAnim }] }]}>
          <TouchableOpacity 
            style={[styles.voiceButton, isListening && styles.voiceButtonActive]} 
            onPress={handleVoiceSearch}
          >
            <Ionicons 
              name={isListening ? "stop" : "mic"} 
              size={80} 
              color="#fff" 
            />
          </TouchableOpacity>
        </Animated.View>

        {/* Status Text */}
        <Text style={styles.statusText}>
          {isListening ? "🎤 Listening..." : "🎯 Ready to order"}
        </Text>

        {/* Instructions */}
        <View style={styles.instructionsContainer}>
          <Text style={styles.instructionsTitle}>How it works:</Text>
          <Text style={styles.instructionItem}>1. Tap the microphone button</Text>
          <Text style={styles.instructionItem}>2. Say what food you want (e.g., "I want chicken biryani")</Text>
          <Text style={styles.instructionItem}>3. Confirm your order</Text>
          <Text style={styles.instructionItem}>4. Your order will be placed automatically!</Text>
        </View>

        {/* Quick Order Buttons */}
        <View style={styles.quickOrderContainer}>
          <Text style={styles.quickOrderTitle}>Or tap to order quickly:</Text>
          <View style={styles.quickOrderButtons}>
            {mockFoodItems.slice(0, 3).map((item) => (
              <TouchableOpacity 
                key={item.id} 
                style={styles.quickOrderBtn}
                onPress={() => placeOrder(item)}
              >
                <Text style={styles.quickOrderText}>{item.name}</Text>
                <Text style={styles.quickOrderPrice}>Rs.{item.price}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#a345b7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 50,
  },
  backBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    padding: 8,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginRight: 40,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginBottom: 50,
    lineHeight: 22,
  },
  voiceButtonContainer: {
    marginBottom: 30,
  },
  voiceButton: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  voiceButtonActive: {
    backgroundColor: '#e74c3c',
    borderColor: '#c0392b',
  },
  statusText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
    marginBottom: 40,
  },
  instructionsContainer: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
    width: '100%',
  },
  instructionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  instructionItem: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 8,
    paddingLeft: 10,
  },
  quickOrderContainer: {
    width: '100%',
  },
  quickOrderTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 15,
  },
  quickOrderButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickOrderBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    padding: 12,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  quickOrderText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  quickOrderPrice: {
    color: '#fff',
    fontSize: 11,
    opacity: 0.8,
  },
});