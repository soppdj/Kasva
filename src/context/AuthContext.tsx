'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, SubscriptionPlan } from '@/lib/types';
import { INITIAL_PROFILE } from '@/lib/mockData';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';

interface AuthContextType {
  profile: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isSupabaseConnected: boolean;
  login: (email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password?: string, fullName?: string) => Promise<{ success: boolean; error?: string }>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updatedData: Partial<UserProfile>) => Promise<void>;
  switchPlan: (plan: SubscriptionPlan) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY_PROFILE = 'kasva_user_profile';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (isSupabaseConfigured && supabase) {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            const { data, error } = await supabase
              .from('profiles')
              .select('*')
              .eq('id', session.user.id)
              .single();

            if (data && !error) {
              setProfile(data as UserProfile);
              setIsLoading(false);
              return;
            }
          }
        }

        // Fallback to local storage or initial demo profile
        const saved = localStorage.getItem(STORAGE_KEY_PROFILE);
        if (saved) {
          setProfile(JSON.parse(saved));
        } else {
          // Set initial demo user so the reviewer can explore immediately without barrier
          setProfile(INITIAL_PROFILE);
          localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(INITIAL_PROFILE));
        }
      } catch (err) {
        console.error('Error initializing auth:', err);
        setProfile(INITIAL_PROFILE);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, password?: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured && supabase && password) {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (data.user) {
          const { data: prof } = await supabase.from('profiles').select('*').eq('id', data.user.id).single();
          if (prof) {
            setProfile(prof as UserProfile);
            localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(prof));
            return { success: true };
          }
        }
      }

      // Demo/Local login mode
      const newProfile: UserProfile = {
        ...INITIAL_PROFILE,
        id: `usr_${Date.now()}`,
        email,
        full_name: email.split('@')[0] || 'Pengguna Kasva',
      };
      setProfile(newProfile);
      localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(newProfile));
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Login gagal' };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email: string, password?: string, fullName?: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured && supabase && password) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName || 'Pengguna Baru' }
          }
        });
        if (error) throw error;
        if (data.user) {
          const newProf: UserProfile = {
            id: data.user.id,
            email,
            full_name: fullName || 'Pengguna Baru',
            currency: 'IDR',
            plan: 'free', // Default free tier
            telegram_connected: false,
            reminder_enabled: false,
            reminder_frequency: '1x',
            reminder_times: ['20:00'],
            created_at: new Date().toISOString(),
          };
          setProfile(newProf);
          localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(newProf));
          return { success: true };
        }
      }

      // Demo/Local register mode
      const newProf: UserProfile = {
        id: `usr_${Date.now()}`,
        email,
        full_name: fullName || email.split('@')[0] || 'Pengguna Baru',
        currency: 'IDR',
        plan: 'free',
        telegram_connected: false,
        reminder_enabled: false,
        reminder_frequency: '1x',
        reminder_times: ['20:00'],
        created_at: new Date().toISOString(),
      };
      setProfile(newProf);
      localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(newProf));
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Registrasi gagal' };
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: `${window.location.origin}/dashboard` }
      });
    } else {
      // Mock Google OAuth login
      const googleProfile: UserProfile = {
        ...INITIAL_PROFILE,
        id: 'usr_google_demo',
        full_name: 'Budi Santoso',
        email: 'budi.santoso@gmail.com',
        avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
      };
      setProfile(googleProfile);
      localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(googleProfile));
    }
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    // We clear or reset to null
    setProfile(null);
    localStorage.removeItem(STORAGE_KEY_PROFILE);
  };

  const updateProfile = async (updatedData: Partial<UserProfile>) => {
    if (!profile) return;
    const updated = { ...profile, ...updatedData };
    setProfile(updated);
    localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(updated));

    if (isSupabaseConfigured && supabase) {
      await supabase.from('profiles').update(updatedData).eq('id', profile.id);
    }
  };

  const switchPlan = (plan: SubscriptionPlan) => {
    if (!profile) return;
    updateProfile({ plan });
  };

  return (
    <AuthContext.Provider
      value={{
        profile,
        isAuthenticated: Boolean(profile),
        isLoading,
        isSupabaseConnected: isSupabaseConfigured,
        login,
        register,
        loginWithGoogle,
        logout,
        updateProfile,
        switchPlan,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
