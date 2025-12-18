import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserData, ReportData, EvidenceItem } from '../types';

interface AuthContextType {
  user: User | null;
  userData: UserData;
  login: (username: string, pin: string) => boolean;
  signup: (username: string, pin: string, school?: string) => boolean;
  logout: () => void;
  addReport: (report: ReportData) => void;
  addTimeCapsuleItem: (item: EvidenceItem) => void;
  updateUserSchool: (school: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const initialUserData: UserData = {
  reports: [],
  timeCapsule: []
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<UserData>(initialUserData);

  // Load user from session on mount
  useEffect(() => {
    const sessionUser = localStorage.getItem('zs_current_user');
    if (sessionUser) {
      const parsedUser = JSON.parse(sessionUser);
      setUser(parsedUser);
      loadUserData(parsedUser.username);
    }
  }, []);

  const loadUserData = (username: string) => {
    const data = localStorage.getItem(`zs_data_${username}`);
    if (data) {
      setUserData(JSON.parse(data));
    } else {
      setUserData(initialUserData);
    }
  };

  const login = (username: string, pin: string): boolean => {
    const usersStr = localStorage.getItem('zs_users');
    const users: User[] = usersStr ? JSON.parse(usersStr) : [];
    const found = users.find(u => u.username === username && u.pin === pin);
    
    if (found) {
      setUser(found);
      localStorage.setItem('zs_current_user', JSON.stringify(found));
      loadUserData(username);
      return true;
    }
    return false;
  };

  const signup = (username: string, pin: string, school?: string): boolean => {
    const usersStr = localStorage.getItem('zs_users');
    const users: User[] = usersStr ? JSON.parse(usersStr) : [];
    
    if (users.find(u => u.username === username)) {
      return false; // User exists
    }

    const newUser: User = { username, pin, school };
    users.push(newUser);
    localStorage.setItem('zs_users', JSON.stringify(users));
    
    // Auto login
    setUser(newUser);
    localStorage.setItem('zs_current_user', JSON.stringify(newUser));
    setUserData(initialUserData);
    return true;
  };

  const logout = () => {
    setUser(null);
    setUserData(initialUserData);
    localStorage.removeItem('zs_current_user');
  };

  const addReport = (report: ReportData) => {
    if (!user) return; // Only save if user exists
    setUserData(prev => {
        const newData = {
          ...prev,
          reports: [report, ...prev.reports]
        };
        localStorage.setItem(`zs_data_${user.username}`, JSON.stringify(newData));
        return newData;
    });
  };

  const addTimeCapsuleItem = (item: EvidenceItem) => {
    if (!user) return;
    setUserData(prev => {
        const newData = {
          ...prev,
          timeCapsule: [item, ...prev.timeCapsule]
        };
        localStorage.setItem(`zs_data_${user.username}`, JSON.stringify(newData));
        return newData;
    });
  };

  const updateUserSchool = (school: string) => {
    if(!user) return;
    const updatedUser = { ...user, school };
    setUser(updatedUser);
    
    // Update in users list
    const usersStr = localStorage.getItem('zs_users');
    let users: User[] = usersStr ? JSON.parse(usersStr) : [];
    users = users.map(u => u.username === user.username ? updatedUser : u);
    localStorage.setItem('zs_users', JSON.stringify(users));
    localStorage.setItem('zs_current_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      userData, 
      login, 
      signup, 
      logout, 
      addReport, 
      addTimeCapsuleItem,
      updateUserSchool
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within a AuthProvider');
  }
  return context;
};
