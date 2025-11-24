import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';

interface User {
  id: string;
  email: string;
  username?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
  updateUsername: (username: string) => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUserProfile = async (userId: string, email: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
      
      if (data) {
        return {
          id: userId,
          email: email,
          username: data.username || data.full_name || email.split('@')[0]
        };
      }
      
      // If no profile exists, create one
      if (error?.code === 'PGRST116') {
        const defaultUsername = email.split('@')[0];
        const { error: insertError } = await supabase
          .from('profiles')
          .insert({
            id: userId,
            username: defaultUsername,
            full_name: defaultUsername,
            email: email,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          });
        
        if (!insertError) {
          return {
            id: userId,
            email: email,
            username: defaultUsername
          };
        }
      }
    } catch (error) {
      // Error fetching user profile
    }
    
    return {
      id: userId,
      email: email,
      username: email.split('@')[0]
    };
  };

  useEffect(() => {
    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        fetchUserProfile(session.user.id, session.user.email || '').then(setUser);
      }
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        const userProfile = await fetchUserProfile(session.user.id, session.user.email || '');
        setUser(userProfile);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const refreshUser = async () => {
    try {
      const { data: { user: authUser } } = await supabase.auth.getUser();
      if (authUser) {
        const userProfile = await fetchUserProfile(authUser.id, authUser.email || '');
        setUser(userProfile);
        return userProfile;
      }
    } catch (error) {
      // Error refreshing user
    }
    return null;
  };

  const updateUsername = async (username: string) => {
    if (user) {
      try {
        // First try to update existing profile
        const { error: updateError } = await supabase
          .from('profiles')
          .update({ 
            username,
            full_name: username,
            updated_at: new Date().toISOString()
          })
          .eq('id', user.id);
        
        // If update fails, try to insert new profile
        if (updateError) {
          const { error: insertError } = await supabase
            .from('profiles')
            .insert({
              id: user.id,
              username,
              full_name: username,
              email: user.email,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString()
            });
          
          if (insertError) {
            return;
          }
        }
        
        // Update local user state immediately
        setUser(prev => prev ? { ...prev, username } : null);
        
      } catch (error) {
        // Error updating username
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signOut, updateUsername, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

export default AuthProvider;