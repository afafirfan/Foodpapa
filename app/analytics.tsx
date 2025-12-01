import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, ActivityIndicator, Dimensions } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface TrackingData {
  totalClicks: number;
  totalSessions: number;
  topElements: Array<{ label: string; count: number; percentage: number }>;
  screenVisits: Array<{ screen: string; count: number; percentage: number }>;
  recentActivity: Array<{
    element_label: string;
    screen_name: string;
    created_at: string;
    action_type: string;
  }>;
  heatmapData: Array<{ x: number; y: number; intensity: number }>;
}

export default function AnalyticsEnhancedScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<TrackingData>({
    totalClicks: 0,
    totalSessions: 0,
    topElements: [],
    screenVisits: [],
    recentActivity: [],
    heatmapData: []
  });
  const [selectedTab, setSelectedTab] = useState<'overview' | 'elements' | 'heatmap' | 'recent'>('overview');
  const [modeFilter, setModeFilter] = useState<'all' | 'elderly' | 'disabled' | 'illiterate'>('all');

  useEffect(() => {
    loadAnalytics();
  }, [modeFilter]);

  const loadAnalytics = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      let clickQuery = supabase
        .from('user_interactions')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .eq('action_type', 'click');
      
      if (modeFilter !== 'all') {
        clickQuery = clickQuery.eq('user_mode', modeFilter);
      }
      
      const { count: clickCount } = await clickQuery;

      let sessionsQuery = supabase
        .from('user_interactions')
        .select('session_id')
        .eq('user_id', user.id);
      
      if (modeFilter !== 'all') {
        sessionsQuery = sessionsQuery.eq('user_mode', modeFilter);
      }
      
      const { data: sessions } = await sessionsQuery;
      
      const uniqueSessions = new Set(sessions?.map(s => s.session_id) || []).size;

      let elementsQuery = supabase
        .from('user_interactions')
        .select('element_label')
        .eq('user_id', user.id)
        .eq('action_type', 'click')
        .not('element_label', 'is', null);
      
      if (modeFilter !== 'all') {
        elementsQuery = elementsQuery.eq('user_mode', modeFilter);
      }
      
      const { data: elements } = await elementsQuery;

      const elementCounts = elements?.reduce((acc: any, item) => {
        acc[item.element_label] = (acc[item.element_label] || 0) + 1;
        return acc;
      }, {});

      const maxCount = Math.max(...Object.values(elementCounts || {}) as number[]);
      const topElements = Object.entries(elementCounts || {})
        .map(([label, count]) => ({ 
          label, 
          count: count as number,
          percentage: ((count as number) / maxCount) * 100
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 15);

      let screensQuery = supabase
        .from('user_interactions')
        .select('screen_name')
        .eq('user_id', user.id);
      
      if (modeFilter !== 'all') {
        screensQuery = screensQuery.eq('user_mode', modeFilter);
      }
      
      const { data: screens } = await screensQuery;

      const screenCounts = screens?.reduce((acc: any, item) => {
        acc[item.screen_name] = (acc[item.screen_name] || 0) + 1;
        return acc;
      }, {});

      const maxScreenCount = Math.max(...Object.values(screenCounts || {}) as number[]);
      const screenVisits = Object.entries(screenCounts || {})
        .map(([screen, count]) => ({ 
          screen, 
          count: count as number,
          percentage: ((count as number) / maxScreenCount) * 100
        }))
        .sort((a, b) => b.count - a.count);

      let recentQuery = supabase
        .from('user_interactions')
        .select('element_label, screen_name, created_at, action_type')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(20);
      
      if (modeFilter !== 'all') {
        recentQuery = recentQuery.eq('user_mode', modeFilter);
      }
      
      const { data: recent } = await recentQuery;

      let coordinatesQuery = supabase
        .from('user_interactions')
        .select('coordinates_x, coordinates_y')
        .eq('user_id', user.id)
        .eq('action_type', 'click')
        .not('coordinates_x', 'is', null)
        .not('coordinates_y', 'is', null);
      
      if (modeFilter !== 'all') {
        coordinatesQuery = coordinatesQuery.eq('user_mode', modeFilter);
      }
      
      const { data: coordinates } = await coordinatesQuery;

      const heatmapData = (coordinates || []).map(c => ({
        x: c.coordinates_x,
        y: c.coordinates_y,
        intensity: 1
      }));

      setData({
        totalClicks: clickCount || 0,
        totalSessions: uniqueSessions,
        topElements,
        screenVisits,
        recentActivity: recent || [],
        heatmapData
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

  const getBarColor = (percentage: number) => {
    if (percentage > 80) return '#e74c3c';
    if (percentage > 60) return '#f39c12';
    if (percentage > 40) return '#3498db';
    return '#a26dcb';
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Analytics Dashboard</Text>
          <Text style={styles.headerSubtitle}>
            {modeFilter === 'all' ? 'All Modes' : modeFilter === 'elderly' ? 'Elderly Mode' : modeFilter === 'disabled' ? 'Disabled Mode' : 'Illiterate Mode'}
          </Text>
        </View>
        <TouchableOpacity onPress={loadAnalytics} style={styles.refreshBtn}>
          <MaterialCommunityIcons name="refresh" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.modeFilters}>
        <TouchableOpacity 
          style={[styles.filterBtn, modeFilter === 'all' && styles.filterBtnActive]}
          onPress={() => setModeFilter('all')}
        >
          <Text style={[styles.filterText, modeFilter === 'all' && styles.filterTextActive]}>All</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.filterBtn, modeFilter === 'elderly' && styles.filterBtnActive]}
          onPress={() => setModeFilter('elderly')}
        >
          <Text style={[styles.filterText, modeFilter === 'elderly' && styles.filterTextActive]}>Elderly</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.filterBtn, modeFilter === 'disabled' && styles.filterBtnActive]}
          onPress={() => setModeFilter('disabled')}
        >
          <Text style={[styles.filterText, modeFilter === 'disabled' && styles.filterTextActive]}>Disabled</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.filterBtn, modeFilter === 'illiterate' && styles.filterBtnActive]}
          onPress={() => setModeFilter('illiterate')}
        >
          <Text style={[styles.filterText, modeFilter === 'illiterate' && styles.filterTextActive]}>Illiterate</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#a26dcb" />
          <Text style={styles.loadingText}>Analyzing data...</Text>
        </View>
      ) : (
        <>
          <View style={styles.tabs}>
            <TouchableOpacity 
              style={[styles.tab, selectedTab === 'overview' && styles.tabActive]}
              onPress={() => setSelectedTab('overview')}
            >
              <Ionicons name="stats-chart" size={18} color={selectedTab === 'overview' ? '#fff' : '#6b4c93'} />
              <Text style={[styles.tabText, selectedTab === 'overview' && styles.tabTextActive]}>Overview</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.tab, selectedTab === 'elements' && styles.tabActive]}
              onPress={() => setSelectedTab('elements')}
            >
              <Ionicons name="bar-chart" size={18} color={selectedTab === 'elements' ? '#fff' : '#6b4c93'} />
              <Text style={[styles.tabText, selectedTab === 'elements' && styles.tabTextActive]}>Charts</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.tab, selectedTab === 'heatmap' && styles.tabActive]}
              onPress={() => setSelectedTab('heatmap')}
            >
              <MaterialCommunityIcons name="fire" size={18} color={selectedTab === 'heatmap' ? '#fff' : '#6b4c93'} />
              <Text style={[styles.tabText, selectedTab === 'heatmap' && styles.tabTextActive]}>Heatmap</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.tab, selectedTab === 'recent' && styles.tabActive]}
              onPress={() => setSelectedTab('recent')}
            >
              <Ionicons name="time" size={18} color={selectedTab === 'recent' ? '#fff' : '#6b4c93'} />
              <Text style={[styles.tabText, selectedTab === 'recent' && styles.tabTextActive]}>Recent</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {selectedTab === 'overview' && (
              <View style={styles.tabContent}>
                <View style={styles.statsGrid}>
                  <View style={[styles.statCard, { backgroundColor: '#667eea' }]}>
                    <View style={styles.statIconContainer}>
                      <Ionicons name="finger-print" size={28} color="#fff" />
                    </View>
                    <Text style={styles.statValue}>{data.totalClicks}</Text>
                    <Text style={styles.statLabel}>Total Clicks</Text>
                  </View>
                  <View style={[styles.statCard, { backgroundColor: '#27ae60' }]}>
                    <View style={styles.statIconContainer}>
                      <Ionicons name="time" size={28} color="#fff" />
                    </View>
                    <Text style={styles.statValue}>{data.totalSessions}</Text>
                    <Text style={styles.statLabel}>Sessions</Text>
                  </View>
                </View>

                <View style={styles.card}>
                  <View style={styles.cardHeader}>
                    <Ionicons name="trophy" size={22} color="#f39c12" />
                    <Text style={styles.cardTitle}>Top 5 Elements</Text>
                  </View>
                  {data.topElements.slice(0, 5).map((item, index) => (
                    <View key={index} style={styles.topItem}>
                      <View style={styles.topItemLeft}>
                        <View style={[styles.medal, index === 0 && styles.medalGold, index === 1 && styles.medalSilver, index === 2 && styles.medalBronze]}>
                          <Text style={styles.medalText}>{index + 1}</Text>
                        </View>
                        <Text style={styles.topItemLabel} numberOfLines={1}>{item.label}</Text>
                      </View>
                      <View style={styles.topItemRight}>
                        <Text style={styles.topItemCount}>{item.count}</Text>
                        <Ionicons name="chevron-forward" size={16} color="#95a5a6" />
                      </View>
                    </View>
                  ))}
                </View>

                <View style={styles.card}>
                  <View style={styles.cardHeader}>
                    <Ionicons name="phone-portrait" size={22} color="#3498db" />
                    <Text style={styles.cardTitle}>Screen Activity</Text>
                  </View>
                  {data.screenVisits.slice(0, 5).map((item, index) => (
                    <View key={index} style={styles.screenItem}>
                      <Text style={styles.screenName}>{item.screen}</Text>
                      <View style={styles.screenBar}>
                        <View style={[styles.screenBarFill, { width: `${item.percentage}%`, backgroundColor: getBarColor(item.percentage) }]} />
                        <Text style={styles.screenCount}>{item.count}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {selectedTab === 'elements' && (
              <View style={styles.tabContent}>
                <View style={styles.card}>
                  <View style={styles.cardHeader}>
                    <Ionicons name="bar-chart" size={22} color="#a26dcb" />
                    <Text style={styles.cardTitle}>Click Distribution</Text>
                  </View>
                  {data.topElements.map((item, index) => (
                    <View key={index} style={styles.chartItem}>
                      <View style={styles.chartItemHeader}>
                        <Text style={styles.chartRank}>#{index + 1}</Text>
                        <Text style={styles.chartLabel} numberOfLines={1}>{item.label}</Text>
                        <Text style={styles.chartValue}>{item.count}</Text>
                      </View>
                      <View style={styles.chartBarContainer}>
                        <View style={[styles.chartBar, { width: `${item.percentage}%`, backgroundColor: getBarColor(item.percentage) }]}>
                          <Text style={styles.chartPercentage}>{Math.round(item.percentage)}%</Text>
                        </View>
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {selectedTab === 'heatmap' && (
              <View style={styles.tabContent}>
                <View style={styles.card}>
                  <View style={styles.cardHeader}>
                    <MaterialCommunityIcons name="fire" size={22} color="#e74c3c" />
                    <Text style={styles.cardTitle}>Click Heatmap</Text>
                  </View>
                  <Text style={styles.heatmapDesc}>Visual representation of click locations</Text>
                  <View style={styles.heatmapContainer}>
                    {data.heatmapData.slice(0, 50).map((point, index) => (
                      <View 
                        key={index} 
                        style={[
                          styles.heatmapDot,
                          {
                            left: `${(point.x / 400) * 100}%`,
                            top: `${(point.y / 800) * 100}%`,
                          }
                        ]} 
                      />
                    ))}
                    {data.heatmapData.length === 0 && (
                      <View style={styles.heatmapEmpty}>
                        <Ionicons name="analytics-outline" size={48} color="#95a5a6" />
                        <Text style={styles.heatmapEmptyText}>No heatmap data yet</Text>
                        <Text style={styles.heatmapEmptySubtext}>Start clicking elements to see patterns</Text>
                      </View>
                    )}
                  </View>
                  <View style={styles.heatmapLegend}>
                    <View style={styles.legendItem}>
                      <View style={[styles.legendDot, { backgroundColor: '#e74c3c' }]} />
                      <Text style={styles.legendText}>High Activity</Text>
                    </View>
                    <View style={styles.legendItem}>
                      <View style={[styles.legendDot, { backgroundColor: '#f39c12' }]} />
                      <Text style={styles.legendText}>Medium</Text>
                    </View>
                    <View style={styles.legendItem}>
                      <View style={[styles.legendDot, { backgroundColor: '#3498db' }]} />
                      <Text style={styles.legendText}>Low</Text>
                    </View>
                  </View>
                </View>
              </View>
            )}

            {selectedTab === 'recent' && (
              <View style={styles.tabContent}>
                <View style={styles.card}>
                  <View style={styles.cardHeader}>
                    <Ionicons name="time" size={22} color="#9b59b6" />
                    <Text style={styles.cardTitle}>Recent Activity</Text>
                  </View>
                  {data.recentActivity.map((item, index) => (
                    <View key={index} style={styles.activityItem}>
                      <View style={[styles.activityDot, { backgroundColor: item.action_type === 'click' ? '#3498db' : '#27ae60' }]} />
                      <View style={styles.activityContent}>
                        <Text style={styles.activityLabel}>{item.element_label || 'Navigation'}</Text>
                        <Text style={styles.activityScreen}>{item.screen_name}</Text>
                      </View>
                      <Text style={styles.activityTime}>{formatDate(item.created_at)}</Text>
                    </View>
                  ))}
                </View>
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
  safe: { flex: 1, backgroundColor: '#f5f7fa' },
  header: {
    backgroundColor: '#a26dcb',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  backBtn: { padding: 4 },
  headerCenter: { flex: 1, marginLeft: 12 },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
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
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
  },
  tabActive: {
    backgroundColor: '#a26dcb',
  },
  tabText: {
    fontSize: 11,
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
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  statIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
  },
  statLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  topItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  topItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  medal: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e1d5f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  medalGold: {
    backgroundColor: '#ffd700',
  },
  medalSilver: {
    backgroundColor: '#c0c0c0',
  },
  medalBronze: {
    backgroundColor: '#cd7f32',
  },
  medalText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  topItemLabel: {
    fontSize: 15,
    color: '#2c3e50',
    fontWeight: '500',
    flex: 1,
  },
  topItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  topItemCount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#a26dcb',
  },
  screenItem: {
    marginBottom: 16,
  },
  screenName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  screenBar: {
    height: 32,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
  },
  screenBarFill: {
    height: '100%',
    justifyContent: 'center',
    paddingLeft: 12,
  },
  screenCount: {
    position: 'absolute',
    right: 12,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  chartItem: {
    marginBottom: 16,
  },
  chartItemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  chartRank: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#95a5a6',
    width: 32,
  },
  chartLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
  },
  chartValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#a26dcb',
  },
  chartBarContainer: {
    height: 28,
    backgroundColor: '#f0f0f0',
    borderRadius: 14,
    overflow: 'hidden',
  },
  chartBar: {
    height: '100%',
    borderRadius: 14,
    justifyContent: 'center',
    paddingHorizontal: 12,
    minWidth: 40,
  },
  chartPercentage: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fff',
  },
  heatmapDesc: {
    fontSize: 13,
    color: '#6b4c93',
    marginBottom: 16,
  },
  heatmapContainer: {
    height: 300,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    position: 'relative',
    marginBottom: 16,
  },
  heatmapDot: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#e74c3c',
    opacity: 0.6,
  },
  heatmapEmpty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heatmapEmptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#95a5a6',
    marginTop: 12,
  },
  heatmapEmptySubtext: {
    fontSize: 13,
    color: '#bdc3c7',
    marginTop: 4,
  },
  heatmapLegend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 12,
    color: '#6b4c93',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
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
  modeFilters: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
    elevation: 1,
  },
  filterBtn: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  filterBtnActive: {
    backgroundColor: '#a26dcb',
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6b4c93',
  },
  filterTextActive: {
    color: '#fff',
  },
});
