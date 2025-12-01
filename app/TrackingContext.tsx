import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { trackingService } from '../lib/trackingService';
import { useAuth } from './AuthContext';
import { useUserMode } from './UserModeContext';

interface TrackingContextType {
  isTrackingEnabled: boolean;
  sessionId: string;
  toggleTracking: () => Promise<void>;
  trackClick: (elementId: string, elementLabel: string, screenNameOrMetadata?: string | any, x?: number, y?: number, metadata?: any) => void;
  trackNavigation: (fromScreenOrToScreen: string, toScreen?: string | any) => void;
  clearTrackingData: () => Promise<boolean>;
}

const TrackingContext = createContext<TrackingContextType | undefined>(undefined);

export function TrackingProvider({ children }: { children: ReactNode }) {
  const [isTrackingEnabled, setIsTrackingEnabled] = useState(false);
  const [sessionId] = useState(() => `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
  const { user } = useAuth();
  const { userMode } = useUserMode();

  useEffect(() => {
    loadTrackingPreference();
  }, []);

  const loadTrackingPreference = async () => {
    try {
      const value = await AsyncStorage.getItem('tracking_enabled');
      setIsTrackingEnabled(value === 'true');
    } catch (error) {
      console.error('Load tracking preference error:', error);
    }
  };

  const toggleTracking = async () => {
    const newValue = !isTrackingEnabled;
    setIsTrackingEnabled(newValue);
    try {
      await AsyncStorage.setItem('tracking_enabled', newValue.toString());
    } catch (error) {
      console.error('Save tracking preference error:', error);
    }
  };

  const trackClick = (
    elementId: string,
    elementLabel: string,
    screenNameOrMetadata?: string | any,
    x?: number,
    y?: number,
    metadata?: any
  ) => {
    if (!isTrackingEnabled || !user) return;

    // Support both old pattern (screenName, x, y, metadata) and new pattern (metadata only)
    let screenName = 'unknown';
    let finalMetadata = metadata;
    
    if (typeof screenNameOrMetadata === 'string') {
      // Old pattern: trackClick(id, label, screenName, x, y, metadata)
      screenName = screenNameOrMetadata;
    } else if (typeof screenNameOrMetadata === 'object') {
      // New pattern: trackClick(id, label, metadata)
      finalMetadata = screenNameOrMetadata;
      screenName = finalMetadata?.screen_name || 'unknown';
    }

    trackingService.trackEvent({
      user_id: user.id,
      user_mode: finalMetadata?.user_mode || userMode,
      screen_name: screenName,
      action_type: 'click',
      element_id: elementId,
      element_label: elementLabel,
      coordinates_x: x,
      coordinates_y: y,
      session_id: sessionId,
      metadata: finalMetadata
    });
  };

  const trackNavigation = (fromScreenOrToScreen: string, toScreenOrMetadata?: string | any) => {
    if (!isTrackingEnabled || !user) return;

    // Support both old pattern (fromScreen, toScreen) and new pattern (toScreen, metadata)
    let fromScreen = 'unknown';
    let toScreen = fromScreenOrToScreen;
    let finalMetadata: any = {};
    
    if (typeof toScreenOrMetadata === 'string') {
      // Old pattern: trackNavigation(fromScreen, toScreen)
      fromScreen = fromScreenOrToScreen;
      toScreen = toScreenOrMetadata;
      finalMetadata = { to_screen: toScreen };
    } else if (typeof toScreenOrMetadata === 'object') {
      // New pattern: trackNavigation(toScreen, metadata)
      finalMetadata = toScreenOrMetadata || {};
      fromScreen = finalMetadata.from_screen || 'unknown';
    }

    trackingService.trackEvent({
      user_id: user.id,
      user_mode: finalMetadata?.user_mode || userMode,
      screen_name: fromScreen,
      action_type: 'navigation',
      element_label: `Navigate to ${toScreen}`,
      session_id: sessionId,
      metadata: { ...finalMetadata, to_screen: toScreen }
    });
  };

  const clearTrackingData = async () => {
    if (!user) return false;
    return await trackingService.clearUserData(user.id);
  };

  return (
    <TrackingContext.Provider value={{
      isTrackingEnabled,
      sessionId,
      toggleTracking,
      trackClick,
      trackNavigation,
      clearTrackingData
    }}>
      {children}
    </TrackingContext.Provider>
  );
}

export function useTracking() {
  const context = useContext(TrackingContext);
  if (!context) {
    throw new Error('useTracking must be used within TrackingProvider');
  }
  return context;
}
