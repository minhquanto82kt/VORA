import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { UserProfile, Companion } from '../types';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (fullName: string, email: string, phone: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updatedData: Partial<UserProfile>) => Promise<void>;
  addCompanion: (companion: Omit<Companion, 'id'>) => void;
  removeCompanion: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function toProfile(user: User, profile?: { full_name?: string | null; phone?: string | null; avatar_url?: string | null }): UserProfile {
  return {
    id: user.id,
    fullName: profile?.full_name || String(user.user_metadata?.full_name || user.email?.split('@')[0] || 'Khách hàng'),
    email: user.email || '',
    phone: profile?.phone || String(user.user_metadata?.phone || ''),
    // Passport data is intentionally not stored in the profile table or browser storage.
    passportNumber: '',
    passportExpiry: '',
    nationality: 'Việt Nam',
    avatar: profile?.avatar_url || undefined,
    rewardPoints: 0,
    companions: [],
    role: typeof user.app_metadata?.role === 'string' ? user.app_metadata.role : undefined,
  };
}

async function loadProfile(user: User): Promise<UserProfile> {
  if (!supabase) throw new Error('Supabase chưa được cấu hình.');
  const { data, error } = await supabase
    .from('profiles')
    .select('full_name,phone,avatar_url')
    .eq('id', user.id)
    .maybeSingle();
  if (error) throw error;
  return toProfile(user, data || undefined);
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    if (!supabase || !isSupabaseConfigured) return;
    let mounted = true;

    void supabase.auth.getSession().then(async ({ data, error }) => {
      if (error || !data.session?.user || !mounted) return;
      try {
        const profile = await loadProfile(data.session.user);
        if (mounted) setUser(profile);
      } catch (profileError) {
        console.error('Không tải được hồ sơ VORA:', profileError);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        if (mounted) setUser(null);
        return;
      }
      // Defer database reads until the auth callback has returned.
      window.setTimeout(() => {
        void loadProfile(session.user).then((profile) => {
          if (mounted) setUser(profile);
        }).catch((profileError) => console.error('Không tải được hồ sơ VORA:', profileError));
      }, 0);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const login = async (email: string, password: string) => {
    if (!supabase || !isSupabaseConfigured) throw new Error('Chưa cấu hình kết nối Supabase.');
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) throw error;
  };

  const register = async (fullName: string, email: string, phone: string, password: string) => {
    if (!supabase || !isSupabaseConfigured) throw new Error('Chưa cấu hình kết nối Supabase.');
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { full_name: fullName.trim(), phone: phone.trim() } },
    });
    if (error) throw error;
    if (!data.session || !data.user) {
      throw new Error('Tài khoản đã được tạo. Vui lòng xác nhận email theo hướng dẫn nhận được rồi đăng nhập.');
    }
    const { error: profileError } = await supabase.from('profiles').upsert({
      id: data.user.id,
      full_name: fullName.trim(),
      phone: phone.trim(),
    });
    if (profileError) throw profileError;
    setUser(await loadProfile(data.user));
  };

  const logout = async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setUser(null);
  };

  const updateProfile = async (updatedData: Partial<UserProfile>) => {
    if (!user || !supabase) return;
    const patch = {
      full_name: updatedData.fullName ?? user.fullName,
      phone: updatedData.phone ?? user.phone,
      avatar_url: updatedData.avatar ?? user.avatar ?? null,
    };
    const { error } = await supabase.from('profiles').upsert({ id: user.id, ...patch });
    if (error) throw error;
    setUser({ ...user, fullName: patch.full_name, phone: patch.phone, avatar: patch.avatar_url || undefined });
  };

  const addCompanion = (companion: Omit<Companion, 'id'>) => {
    if (!user) return;
    setUser({ ...user, companions: [...user.companions, { ...companion, id: crypto.randomUUID() }] });
  };

  const removeCompanion = (id: string) => {
    if (!user) return;
    setUser({ ...user, companions: user.companions.filter((companion) => companion.id !== id) });
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, updateProfile, addCompanion, removeCompanion }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
