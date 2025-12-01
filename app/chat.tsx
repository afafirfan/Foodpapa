import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons, FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ChatScreen() {
  const router = useRouter();
  const [messages, setMessages] = useState([
    { id: 1, from: 'agent', text: 'Welcome, how can we help you?' },
    { id: 2, from: 'user', text: 'I need help with my order' },
    { id: 3, from: 'agent', text: 'Sure! I can help you with your order. What specific issue are you facing?' },
    { id: 4, from: 'user', text: 'When will my order arrive?' },
    { id: 5, from: 'agent', text: 'Your order from Broadway Pizza is currently being prepared. Estimated delivery time is 30-40 minutes.' }
  ]);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back-circle" size={36} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chat Support</Text>
      </View>

      {/* Chat Box */}
      <View style={styles.chatBoxOuter}>
        <ScrollView contentContainerStyle={styles.chatContent} showsVerticalScrollIndicator={false}>
          {messages.map((msg, idx) => (
            <View
              key={msg.id}
              style={[
                styles.msgRow,
                msg.from === 'agent' ? styles.msgRowAgent : styles.msgRowUser,
              ]}
            >
              <View style={styles.avatarCol}>
                {msg.from === 'agent' ? (
                  <View style={styles.agentAvatar}>
                    <FontAwesome name="headphones" size={16} color="#a26dcb" />
                  </View>
                ) : null}
              </View>
              <View style={{ flex: 1 }}>
                <View style={[
                  styles.bubble,
                  msg.from === 'agent'
                    ? styles.agentBubble
                    : styles.userBubble
                ]}>
                  <Text style={[
                    styles.bubbleText,
                    msg.from === 'user' && { color: '#fff' }
                  ]}>
                    {msg.text}
                  </Text>
                </View>
              </View>
              <View style={styles.avatarCol}>
                {msg.from === 'user' ? (
                  <View style={styles.userAvatar}>
                    <FontAwesome name="user" size={16} color="#fff" />
                  </View>
                ) : null}
              </View>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* End Chat Button */}
      <TouchableOpacity style={styles.endBtn} onPress={() => router.back()}>
        <Text style={styles.endBtnText}>End Chat</Text>
      </TouchableOpacity>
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
    marginBottom: 15,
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
  chatBoxOuter: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    margin: 20,
    marginTop: 10,
    marginBottom: 15,
    elevation: 4,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  chatContent: {
    padding: 15,
    paddingBottom: 20,
  },
  msgRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginVertical: 8,
  },
  msgRowUser: { justifyContent: 'flex-end' },
  msgRowAgent: { justifyContent: 'flex-start' },
  avatarCol: { 
    width: 35, 
    alignItems: 'center', 
    justifyContent: 'flex-end',
    marginBottom: 5,
  },
  agentAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#f8f4fc",
    borderWidth: 2,
    borderColor: "#a26dcb",
    alignItems: 'center',
    justifyContent: 'center',
  },
  userAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#a26dcb",
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubble: {
    maxWidth: '85%',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  agentBubble: {
    backgroundColor: "#f8f4fc",
    borderColor: "#e1d5f0",
    borderWidth: 1,
  },
  userBubble: {
    backgroundColor: "#a26dcb",
  },
  bubbleText: {
    color: "#6b4c93",
    fontSize: 15,
    fontWeight: "500",
    lineHeight: 20,
  },
  endBtn: {
    backgroundColor: "#e74c3c",
    marginBottom: 30,
    alignSelf: "center",
    borderRadius: 25,
    width: 200,
    paddingVertical: 15,
    elevation: 4,
    shadowColor: "#e74c3c",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  endBtnText: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    letterSpacing: 0.5,
  }
});