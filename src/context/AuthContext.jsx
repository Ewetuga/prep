
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('prepup_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('prepup_user', JSON.stringify(userData));
  };

const register = (userData) => {
  const now = new Date();
  const isFreeTrial = userData.plan === 'trial';

  const trialEndsAt = new Date(now);
  trialEndsAt.setDate(trialEndsAt.getDate() + 7);

  const newUser = {
    ...userData,
    registeredAt: now.toISOString(),
    ...(isFreeTrial
      ? {
          subscriptionStatus: 'active',
          paymentStatus: 'not_required',
          trialStartedAt: now.toISOString(),
          trialEndsAt: trialEndsAt.toISOString(),
        }
      : {
          subscriptionStatus: 'pending',
          paymentStatus: 'pending',
          trialStartedAt: null,
          trialEndsAt: null,
        }),
  };

  setUser(newUser);
  localStorage.setItem('prepup_user', JSON.stringify(newUser));

  return newUser;
};

  const updateUser = (updatedData) => {
    setUser((currentUser) => {
      if (!currentUser) return null;

      const updatedUser = {
        ...currentUser,
        ...updatedData,
      };

      localStorage.setItem('prepup_user', JSON.stringify(updatedUser));

      return updatedUser;
    });
  };
  const enablePlanPreview = () => {
  updateUser({ previewPlan: true });
};

  const logout = () => {
    setUser(null);
    localStorage.removeItem('prepup_user');
  };

  return (
  <AuthContext.Provider value={{ user, login, register, updateUser, enablePlanPreview, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
