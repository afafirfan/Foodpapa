import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';
import { useLanguage } from './LanguageContext';

interface TrackingData {
  totalClicks: number;
  totalSessions: number;
  topElements: Array<{ label: string; count: number }>;
  screenVisits: Array<{ screen: string; count: number }>;
  recentActivity: Array<{
    element_label: string;
    screen_name: string;
    created_at: string;
    action_type: string;
  }>;
}

export default function AnalyticsScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<TrackingData>({
    totalClicks: 0,
    totalSessions: 0,
    topElements: [],
    screenVisits: [],
    recentActivity: []
  });
  const [selectedTab, setSelectedTab] = useState<'overview' | 'elements' | 'screens' | 'recent'>('overview');

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      // Total clicks
      const { count: clickCount } = await supabase
        .from('user_interactions')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .eq('action_type', 'click');

      // Total sessions
      const { data: sessions } = await supabase
        .from('user_interactions')
        .select('session_id')
        .eq('user_id', user.id);
      
      const uniqueSessions = new Set(sessions?.map(s => s.session_id) || []).size;

      // Top elements
      const { data: elements } = await supabase
        .from('user_interactions')
        .select('element_label')
        .eq('user_id', user.id)
        .eq('action_type', 'click')
        .not('element_label', 'is', null);

      const elementCounts = elements?.reduce((acc: any, item) => {
        acc[item.element_label] = (acc[item.element_label] || 0) + 1;
        return acc;
      }, {});

      const topElements = Object.entries(elementCounts || {})
        .map(([label, count]) => ({ label, count: count as number }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10);

      // Screen visits
      const { data: screens } = await supabase
        .from('user_interactions')
        .select('screen_name')
        .eq('user_id', user.id);

      const screenCounts = screens?.reduce((acc: any, item) => {
        acc[item.screen_name] = (acc[item.screen_name] || 0) + 1;
        return acc;
      }, {});

      const screenVisits = Object.entries(screenCounts || {})
        .map(([screen, count]) => ({ screen, count: count as number }))
        .sort((a, b) => b.count - a.count);

      // Recent activity
      const { data: recent } = await supabase
        .from('user_interactions')
        .select('element_label, screen_name, created_at, action_type')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(20);

      setData({
        totalClicks: clickCount || 0,
        totalSessions: uniqueSessions,
        topElements,
        screenVisits,
        recentActivity: recent || []
      });
    } catch (error) {
      console.error('Analytics error:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Activity Analytics</Text>
        <TouchableOpacity onPress={loadAnalytics} style={styles.refreshBtn}>
          <Ionicons name="refresh" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#a26dcb" />
          <Text style={styles.loadingText}>Loading analytics...</Text>
        </View>
      ) : (
        <>
          {/* Tabs */}
          <View style={styles.tabs}>
            <TouchableOpacity 
              style={[styles.tab, selectedTab === 'overview' && styles.tabActive]}
              onPress={() => setSelectedTab('overview')}
            >
              <Text style={[styles.tabText, selectedTab === 'overview' && styles.tabTextActive]}>Overview</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.tab, selectedTab === 'elements' && styles.tabActive]}
              onPress={() => setSelectedTab('elements')}
            >
              <Text style={[styles.tabText, selectedTab === 'elements' && styles.tabTextActive]}>Top Clicks</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.tab, selectedTab === 'screens' && styles.tabActive]}
              onPress={() => setSelectedTab('screens')}
            >
              <Text style={[styles.tabText, selectedTab === 'screens' && styles.tabTextActive]}>Screens</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.tab, selectedTab === 'recent' && styles.tabActive]}
              onPress={() => setSelectedTab('recent')}
            >
              <Text style={[styles.tabText, selectedTab === 'recent' && styles.tabTextActive]}>Recent</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {/* Overview Tab */}
            {selectedTab === 'overview' && (
              <View style={styles.tabContent}>
                <View style={styles.statsGrid}>
                  <View style={styles.statCard}>
                    <Ionicons name="finger-print" size={32} color="#a26dcb" />
                    <Text style={styles.statValue}>{data.totalClicks}</Text>
                    <Text style={styles.statLabel}>Total Clicks</Text>
                  </View>
                  <View style={styles.statCard}>
                    <Ionicons name="time" size={32} color="#27ae60" />
                    <Text style={styles.statValue}>{data.totalSessions}</Text>
                    <Text style={styles.statLabel}>Sessions</Text>
                  </View>
                </View>

                <Text style={styles.sectionTitle}>Top 5 Clicked Elements</Text>
                {data.topElements.slice(0, 5).map((item, index) => (
                  <View key={index} style={styles.listItem}>
                    <View style={styles.listItemLeft}>
                      <View style={[styles.rank, index === 0 && styles.rankGold]}>
                        <Text style={styles.rankText}>{index + 1}</Text>
                      </View>
                      <Text style={styles.listItemLabel}>{item.label}</Text>
                    </View>
                    <Text style={styles.listItemValue}>{item.count}</Text>
                  </View>
                ))}

                <Text style={styles.sectionTitle}>Screen Visits</Text>
                {data.screenVisits.slice(0, 5).map((item, index) => (
                  <View key={index} style={styles.listItem}>
                    <Text style={styles.listItemLabel}>{item.screen}</Text>
                    <Text style={styles.listItemValue}>{item.count}</Text>
                  </View>
                ))}
              </View>
            )}

            {/* Top Elements Tab */}
            {selectedTab === 'elements' && (
              <View style={styles.tabContent}>
                <Text style={styles.sectionTitle}>Most Clicked Elements</Text>
                {data.topElements.map((item, index) => (
                  <View key={index} style={styles.listItem}>
                    <View style={styles.listItemLeft}>
                      <View style={[styles.rank, index < 3 && styles.rankGold]}>
                        <Text style={styles.rankText}>{index + 1}</Text>
                      </View>
                      <Text style={styles.listItemLabel}>{item.label}</Text>
                    </View>
                    <View style={styles.progressContainer}>
                      <View style={[styles.progressBar, { width: `${(item.count / data.topElements[0].count) * 100}%` }]} />
                      <Text style={styles.listItemValue}>{item.count}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}

            {/* Screens Tab */}
            {selectedTab === 'screens' && (
              <View style={styles.tabContent}>
                <Text style={styles.sectionTitle}>Screen Interactions</Text>
                {data.screenVisits.map((item, index) => (
                  <View key={index} style={styles.listItem}>
                    <View style={styles.listItemLeft}>
                      <Ionicons name="phone-portrait" size={20} color="#a26dcb" />
                      <Text style={styles.listItemLabel}>{item.screen}</Text>
                    </View>
                    <Text style={styles.listItemValue}>{item.count}</Text>
                  </View>
                ))}
              </View>
            )}

            {/* Recent Activity Tab */}
            {selectedTab === 'recent' && (
              <View style={styles.tabContent}>
                <Text style={styles.sectionTitle}>Recent Activity</Text>
                {data.recentActivity.map((item, index) => (
                  <View key={index} style={styles.activityItem}>
                    <View style={styles.activityIcon}>
                      <Ionicons 
                        name={item.action_type === 'click' ? 'finger-print' : 'navigate'} 
                        size={16} 
                        color="#a26dcb" 
                      />
                    </View>
                    <View style={styles.activityContent}>
                      <Text style={styles.activityLabel}>{item.element_label || 'Navigation'}</Text>
                      <Text style={styles.activityScreen}>{item.screen_name}</Text>
                    </View>
                    <Text style={styles.activityTime}>{formatDate(item.created_at)}</Text>
                  </View>
                ))}
              </View>
            )}

            <View style={{ height: 40 }} />
          </ScrollView>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8f9fa' },
  header: {
    backgroundColor: '#a26dcb',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    elevation: 4,
  },
  backBtn: { padding: 4 },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
    textAlign: 'center',
  },
  refreshBtn: { padding: 4 },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6b4c93',
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 8,
    elevation: 2,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: '#a26dcb',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6b4c93',
  },
  tabTextActive: {
    color: '#fff',
  },
  content: {
    flex: 1,
  },
  tabContent: {
    padding: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    elevation: 2,
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#6b4c93',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
    marginTop: 8,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    elevation: 1,
  },
  listItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  rank: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#e1d5f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rankGold: {
    backgroundColor: '#ffd700',
  },
  rankText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  listItemLabel: {
    fontSize: 15,
    color: '#2c3e50',
    fontWeight: '500',
    flex: 1,
  },
  listItemValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#a26dcb',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#a26dcb',
    borderRadius: 3,
    minWidth: 20,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    elevation: 1,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f8f4fc',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
  },
  activityScreen: {
    fontSize: 12,
    color: '#6b4c93',
    marginTop: 2,
  },
  activityTime: {
    fontSize: 12,
    color: '#95a5a6',
  },
});
