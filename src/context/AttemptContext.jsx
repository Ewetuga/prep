
import { createContext, useContext, useState } from 'react';

const AttemptContext = createContext(null);

export function AttemptProvider({ children }) {
  const [attempts, setAttempts] = useState(() => {
    try {
      const savedAttempts = localStorage.getItem('prepup_attempts');
      return savedAttempts ? JSON.parse(savedAttempts) : [];
    } catch {
      return [];
    }
  });

  const addAttempt = (attempt) => {
    setAttempts((previousAttempts) => {
      const updatedAttempts = [attempt, ...previousAttempts];

      localStorage.setItem(
        'prepup_attempts',
        JSON.stringify(updatedAttempts)
      );

      return updatedAttempts;
    });
  };

  return (
    <AttemptContext.Provider value={{ attempts, addAttempt }}>
      {children}
    </AttemptContext.Provider>
  );
}

export const useAttempts = () => useContext(AttemptContext);
