import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, Companion } from '../types';

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (email: string, fullName?: string) => void;
  register: (fullName: string, email: string, phone: string, passportNumber: string, passportExpiry: string) => void;
  logout: () => void;
  updateProfile: (updatedData: Partial<UserProfile>) => void;
  addCompanion: (companion: Omit<Companion, 'id'>) => void;
  removeCompanion: (id: string) => void;
}

const DEFAULT_USER: UserProfile = {
  id: 'usr-vora-101',
  fullName: 'Tô Minh Quân',
  email: 'tominhquan.kt@gmail.com',
  phone: '0908 123 456',
  passportNumber: 'C8921472',
  passportExpiry: '2031-08-15',
  nationality: 'Việt Nam',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
  rewardPoints: 1250,
  companions: [
    {
      id: 'comp-01',
      fullName: 'Nguyễn Thị Mai Phương',
      relation: 'Vợ / Chồng',
      passportNumber: 'C7481920',
      passportExpiry: '2030-11-20',
      nationality: 'Việt Nam',
      phone: '0912 345 678'
    },
    {
      id: 'comp-02',
      fullName: 'Tô Gia Bảo',
      relation: 'Con',
      passportNumber: 'C9932145',
      passportExpiry: '2029-04-12',
      nationality: 'Việt Nam'
    }
  ]
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('vora_user_profile');
      if (saved) return JSON.parse(saved);
    } catch {
      // Fallback
    }
    return DEFAULT_USER;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('vora_user_profile', JSON.stringify(user));
    } else {
      localStorage.removeItem('vora_user_profile');
    }
  }, [user]);

  const login = (email: string, fullName?: string) => {
    if (user && user.email === email) {
      return;
    }
    const newUser: UserProfile = {
      ...DEFAULT_USER,
      id: `usr-${Date.now()}`,
      email,
      fullName: fullName || (email.split('@')[0].toUpperCase())
    };
    setUser(newUser);
  };

  const register = (
    fullName: string,
    email: string,
    phone: string,
    passportNumber: string,
    passportExpiry: string
  ) => {
    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      fullName,
      email,
      phone,
      passportNumber,
      passportExpiry,
      nationality: 'Việt Nam',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      rewardPoints: 500, // Tặng 500 điểm chào mừng
      companions: []
    };
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updatedData: Partial<UserProfile>) => {
    setUser(prev => (prev ? { ...prev, ...updatedData } : null));
  };

  const addCompanion = (compData: Omit<Companion, 'id'>) => {
    if (!user) return;
    const newComp: Companion = {
      ...compData,
      id: `comp-${Date.now()}`
    };
    setUser({
      ...user,
      companions: [...user.companions, newComp]
    });
  };

  const removeCompanion = (id: string) => {
    if (!user) return;
    setUser({
      ...user,
      companions: user.companions.filter(c => c.id !== id)
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateProfile,
        addCompanion,
        removeCompanion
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
