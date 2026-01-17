
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, role: Role) => Promise<void>;
  register: (userData: Partial<User>) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  refreshUser: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('omnivendor_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, role: Role) => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise(r => setTimeout(r, 800));
    
    // For demo: auto-fetch/create user from mock storage
    const allUsers: User[] = JSON.parse(localStorage.getItem('omnivendor_db_users') || '[]');
    let foundUser = allUsers.find(u => u.email === email);

    if (foundUser) {
      if (foundUser.isSuspended) throw new Error("Account suspended");
      setUser(foundUser);
      localStorage.setItem('omnivendor_user', JSON.stringify(foundUser));
    } else {
      throw new Error("User not found");
    }
    setIsLoading(false);
  };

  const register = async (userData: Partial<User>) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 800));
    
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: userData.name || 'User',
      email: userData.email!,
      role: userData.role || Role.BUYER,
      isVerified: userData.role === Role.BUYER, // Buyers verified by default in demo
      isSuspended: false,
      ...userData
    };

    const allUsers: User[] = JSON.parse(localStorage.getItem('omnivendor_db_users') || '[]');
    if (allUsers.find(u => u.email === newUser.email)) {
      setIsLoading(false);
      throw new Error("Email already exists");
    }
    
    allUsers.push(newUser);
    localStorage.setItem('omnivendor_db_users', JSON.stringify(allUsers));
    setUser(newUser);
    localStorage.setItem('omnivendor_user', JSON.stringify(newUser));
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('omnivendor_user');
  };

  const refreshUser = () => {
    const allUsers: User[] = JSON.parse(localStorage.getItem('omnivendor_db_users') || '[]');
    if (user) {
      const updated = allUsers.find(u => u.id === user.id);
      if (updated) {
        setUser(updated);
        localStorage.setItem('omnivendor_user', JSON.stringify(updated));
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
