import { supabase } from './supabase';
import { Dimensions } from 'react-native';

interface TrackingEvent {
  user_id: string;
  user_mode: string;
  screen_name: string;
  action_type: 'click' | 'navigation' | 'scroll' | 'voice_input' | 'toggle';
  element_id?: string;
  element_label?: string;
  coordinates_x?: number;
  coordinates_y?: number;
  session_id: string;
  metadata?: Record<string, any>;
}

class TrackingService {
  private eventQueue: TrackingEvent[] = [];
  private batchSize = 10;
  private flushInterval = 30000; // 30 seconds
  private flushTimer: NodeJS.Timeout | null = null;

  constructor() {
    this.startFlushTimer();
  }

  private startFlushTimer() {
    if (this.flushTimer) clearInterval(this.flushTimer);
    this.flushTimer = setInterval(() => {
      this.flush();
    }, this.flushInterval);
  }

  async trackEvent(event: TrackingEvent) {
    const { width, height } = Dimensions.get('window');
    
    const fullEvent = {
      ...event,
      screen_width: width,
      screen_height: height,
      created_at: new Date().toISOString()
    };

    this.eventQueue.push(fullEvent);

    if (this.eventQueue.length >= this.batchSize) {
      await this.flush();
    }
  }

  async flush() {
    if (this.eventQueue.length === 0) return;

    const eventsToSend = [...this.eventQueue];
    this.eventQueue = [];

    try {
      const { error } = await supabase
        .from('user_interactions')
        .insert(eventsToSend);

      if (error) {
        console.error('Tracking error:', error);
        // Re-add failed events back to queue
        this.eventQueue.unshift(...eventsToSend);
      }
    } catch (error) {
      console.error('Tracking flush error:', error);
      this.eventQueue.unshift(...eventsToSend);
    }
  }

  async clearUserData(userId: string) {
    try {
      const { error } = await supabase
        .from('user_interactions')
        .delete()
        .eq('user_id', userId);

      if (error) {
        console.error('Clear tracking data error:', error);
        return false;
      }
      return true;
    } catch (error) {
      console.error('Clear tracking data error:', error);
      return false;
    }
  }

  destroy() {
    if (this.flushTimer) {
      clearInterval(this.flushTimer);
      this.flushTimer = null;
    }
    this.flush();
  }
}

export const trackingService = new TrackingService();
