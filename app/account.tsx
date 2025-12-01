import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from './AuthContext';
import { useUserMode } from './UserModeContext';
import { useMagnify } from './MagnifyContext';
import { useLanguage } from './LanguageContext';
import { useTracking } from './TrackingContext';

export default function AccountScreen() {
   
  const router = useRouter();
  const { user, signOut, updateUsername, refreshUser } = useAuth();
  const { userMode } = useUserMode();
  const { isMagnified, toggleMagnify, textScale } = useMagnify();
  const { t } = useLanguage();
  const { isTrackingEnabled, toggleTracking, clearTrackingData } = useTracking();
  const [showUsernameEdit, setShowUsernameEdit] = useState(false);
  const [newUsername, setNewUsername] = useState(user?.username || ''); 
  
  // Update newUsername when user data changes
  React.useEffect(() => {
    setNewUsername(user?.username || '');
  }, [user?.username]);

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: async () => {
            await signOut();
            router.replace('/login');
          }
        }
      ]
    );
  };

  const handleUsernameUpdate = async () => {
    if (newUsername.trim()) {
      try {
        await updateUsername(newUsername.trim());
        await refreshUser();
        setShowUsernameEdit(false);
        Alert.alert('Success', 'Username updated successfully!');
      } catch (error) {
        Alert.alert('Error', 'Failed to update username. Please try again.');
      }
    }
  };

  const handleClearTrackingData = () => {
    Alert.alert(
      'Clear Tracking Data',
      'Are you sure you want to delete all your activity tracking data? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear', 
          style: 'destructive',
          onPress: async () => {
            const success = await clearTrackingData();
            if (success) {
              Alert.alert('Success', 'Tracking data cleared successfully!');
            } else {
              Alert.alert('Error', 'Failed to clear tracking data.');
            }
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBackBtn}>
          <Ionicons name="arrow-back" size={30} color="#a26dcb" style={{backgroundColor:"#fff",borderRadius:20,padding:3}} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, userMode === 'normal' && { fontSize: 22 * textScale }]}>{t('account')}</Text>
      </View>

      {/* Main Content */}
      <ScrollView 
        style={styles.body} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* User Info */}
        <View style={styles.userInfo}>
          <Text style={[styles.userEmail, userMode === 'normal' && { fontSize: 18 * textScale }]}>{user?.email}</Text>
          <View style={styles.usernameRow}>
            {showUsernameEdit ? (
              <View style={styles.usernameEdit}>
                <TextInput
                  style={styles.usernameInput}
                  value={newUsername}
                  onChangeText={setNewUsername}
                  placeholder={t('enterUsername')}
                />
                <TouchableOpacity onPress={handleUsernameUpdate} style={styles.saveBtn}>
                  <Text style={[styles.saveBtnText, userMode === 'normal' && { fontSize: 14 * textScale }]}>{t('save')}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setShowUsernameEdit(false)} style={styles.cancelBtn}>
                  <Text style={[styles.cancelBtnText, userMode === 'normal' && { fontSize: 14 * textScale }]}>{t('cancel')}</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity onPress={() => setShowUsernameEdit(true)} style={styles.usernameContainer}>
                <Text style={[styles.username, userMode === 'normal' && { fontSize: 16 * textScale }]}>@{user?.username}</Text>
                <Ionicons name="pencil" size={16} color="#a26dcb" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* General */}
        <Text style={[styles.sectionHead, userMode === 'normal' && { fontSize: 18 * textScale }]}>{t('general')}</Text>
        <TouchableOpacity><Text style={[styles.link, userMode === 'normal' && { fontSize: 16 * textScale }]}>{t('changePassword')}</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/address')}><Text style={[styles.link, userMode === 'normal' && { fontSize: 16 * textScale }]}>{t('myAddresses')}</Text></TouchableOpacity>
        <View style={styles.hr} />

        {/* Privacy & Tracking */}
        <Text style={[styles.sectionHead, userMode === 'normal' && { fontSize: 18 * textScale }]}>Privacy & Tracking</Text>
        <View style={styles.trackingRow}>
          <View style={{flex: 1}}>
            <Text style={[styles.trackingLabel, userMode === 'normal' && { fontSize: 16 * textScale }]}>Enable Activity Tracking</Text>
            <Text style={[styles.trackingDesc, userMode === 'normal' && { fontSize: 12 * textScale }]}>Help us improve your experience by tracking app usage</Text>
          </View>
          <Switch
            value={isTrackingEnabled}
            onValueChange={toggleTracking}
            trackColor={{ false: '#d1d1d1', true: '#a26dcb' }}
            thumbColor={isTrackingEnabled ? '#8e44ad' : '#f4f3f4'}
          />
        </View>
        {isTrackingEnabled && (
          <>
            <TouchableOpacity onPress={() => router.push('/analytics')} style={styles.viewAnalyticsBtn}>
              <Ionicons name="stats-chart" size={18} color="#a26dcb" />
              <Text style={[styles.viewAnalyticsText, userMode === 'normal' && { fontSize: 14 * textScale }]}>View Activity Analytics</Text>
              <Ionicons name="chevron-forward" size={18} color="#a26dcb" />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleClearTrackingData} style={styles.clearDataBtn}>
              <Ionicons name="trash-outline" size={18} color="#e74c3c" />
              <Text style={[styles.clearDataText, userMode === 'normal' && { fontSize: 14 * textScale }]}>Clear Tracking Data</Text>
            </TouchableOpacity>
          </>
        )}
        <View style={styles.hr} />

        {/* Help & Support */}
        <Text style={[styles.sectionHead, userMode === 'normal' && { fontSize: 18 * textScale }]}>{t('helpSupport')}</Text>
        <TouchableOpacity onPress={() => router.push('/chat')}><Text style={[styles.link, userMode === 'normal' && { fontSize: 16 * textScale }]}>{t('liveChat')}</Text></TouchableOpacity>
        <TouchableOpacity><Text style={[styles.link, userMode === 'normal' && { fontSize: 16 * textScale }]}>{t('aboutUs')}</Text></TouchableOpacity>
        <TouchableOpacity><Text style={[styles.link, userMode === 'normal' && { fontSize: 16 * textScale }]}>{t('termsConditions')}</Text></TouchableOpacity>
        <TouchableOpacity><Text style={[styles.link, userMode === 'normal' && { fontSize: 16 * textScale }]}>{t('privacyPolicy')}</Text></TouchableOpacity>
        <TouchableOpacity><Text style={[styles.link, userMode === 'normal' && { fontSize: 16 * textScale }]}>{t('contactUs')}</Text></TouchableOpacity>
        <View style={styles.hr} />

        {/* Logout / Delete */}
        <TouchableOpacity onPress={handleLogout}><Text style={[styles.logout, userMode === 'normal' && { fontSize: 16 * textScale }]}>{t('logout')}</Text></TouchableOpacity>
        <TouchableOpacity><Text style={[styles.delete, userMode === 'normal' && { fontSize: 16 * textScale }]}>{t('deleteAccount')}</Text></TouchableOpacity>

        {/* Buttons */}
        <TouchableOpacity style={styles.bigBtn}>
          <Text style={[styles.bigBtnText, userMode === 'normal' && { fontSize: 16 * textScale }]}>{t('changeLanguage')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bigBtn2} onPress={() => router.push('/landing')}>
          <Text style={[styles.bigBtnText, userMode === 'normal' && { fontSize: 16 * textScale }]}>{t('switchMode')}</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Magnify Button for Normal Mode */}
      {userMode === 'normal' && (
        <TouchableOpacity style={styles.magnifyBtn} onPress={toggleMagnify}>
          <Ionicons name={isMagnified ? "contract" : "expand"} size={60} color="#fff" />
        </TouchableOpacity>
      )}

      {/* Bottom nav */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.navItem} onPress={() => {
          if (userMode === 'disabled') router.push('/home-disabled');
          else if (userMode === 'illiterate') router.push('/home-illiterate');
          else router.push('/home');
        }}>
          <Ionicons name="home" size={28} color="#fff" />
          <Text style={[styles.navLabel, userMode === 'normal' && { fontSize: 13 * textScale }]}>{t('home')}</Text>
        </TouchableOpacity>
        {userMode === 'disabled' || userMode === 'illiterate' ? (
          <TouchableOpacity style={styles.cartButton} onPress={() => {
            if (userMode === 'disabled') router.push('/home-disabled');
            else router.push('/home-illiterate');
          }}>
            <Ionicons name="mic" size={32} color="#fff" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.cartButton} onPress={() => router.push('/cart')}>
            <MaterialIcons name="shopping-cart" size={32} color="#fff" />
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="person" size={28} color="#fff" />
          <Text style={[styles.navLabel, userMode === 'normal' && { fontSize: 13 * textScale }]}>{t('account')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f8f9fa" },
  headerBar: {
    backgroundColor: "#a26dcb",
    borderBottomLeftRadius: 25, 
    borderBottomRightRadius: 25,
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
    elevation: 8,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  headerBackBtn: {
    position: 'absolute',
    left: 20,
    zIndex: 10,
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 22,
    color: "#fff",
    letterSpacing: 1,
  },
  body: { 
    flex: 1, 
    paddingHorizontal: 20,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  userInfo: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#a26dcb',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  userEmail: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  usernameRow: {
    marginTop: 5,
  },
  usernameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  username: {
    fontSize: 16,
    color: '#a26dcb',
    fontWeight: '600',
  },
  usernameEdit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  usernameInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#a26dcb',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
  saveBtn: {
    backgroundColor: '#27ae60',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  saveBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  cancelBtn: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  cancelBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  sectionHead: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#2c3e50",
    marginTop: 15,
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  link: {
    color: "#6b4c93",
    fontSize: 16,
    marginVertical: 8,
    paddingLeft: 5,
    fontWeight: "500",
  },
  hr: {
    borderBottomColor: "#e1d5f0",
    borderBottomWidth: 2,
    marginVertical: 20,
  },
  logout: {
    color: "#e74c3c",
    fontSize: 16,
    marginVertical: 8,
    paddingLeft: 5,
    fontWeight: "600",
  },
  delete: {
    color: "#c0392b",
    fontSize: 16,
    marginVertical: 8,
    paddingLeft: 5,
    marginBottom: 25,
    fontWeight: "600",
  },
  bigBtn: {
    alignSelf: "center",
    backgroundColor: "#a26dcb",
    borderRadius: 25,
    marginTop: 20,
    marginBottom: 15,
    width: 250,
    paddingVertical: 15,
    elevation: 4,
    shadowColor: "#a26dcb",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  bigBtn2: {
    alignSelf: "center",
    backgroundColor: "#8e44ad",
    borderRadius: 25,
    width: 250,
    paddingVertical: 15,
    elevation: 4,
    shadowColor: "#8e44ad",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  bigBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
    letterSpacing: 0.5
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
  trackingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#a26dcb',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  trackingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  trackingDesc: {
    fontSize: 12,
    color: '#95a5a6',
  },
  clearDataBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e74c3c',
  },
  clearDataText: {
    color: '#e74c3c',
    fontSize: 14,
    fontWeight: '600',
  },
  viewAnalyticsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: '#f8f4fc',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#a26dcb',
    marginBottom: 10,
  },
  viewAnalyticsText: {
    color: '#a26dcb',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    marginLeft: 8,
  },
});