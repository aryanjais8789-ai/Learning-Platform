/**
 * UserContext — manages user profile state with localStorage persistence.
 */
import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { defaultUserProfile } from '../data/seedData';

const UserContext = createContext(null);
const STORAGE_KEY = 'examverse-user';

function getInitialUser() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.warn('Failed to load user data:', e);
  }
  return defaultUserProfile;
}

export function UserProvider({ children }) {
  const [user, setUser] = useState(getInitialUser);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }, [user]);

  const updateUser = useCallback((updates) => {
    setUser(prev => ({ ...prev, ...updates }));
  }, []);

  const selectExam = useCallback((examId) => {
    setUser(prev => ({ ...prev, selectedExamId: examId }));
  }, []);

  return (
    <UserContext.Provider value={{ user, updateUser, selectExam }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within UserProvider');
  return ctx;
}
