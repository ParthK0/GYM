import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

interface PinContextType {
  isUnlocked: boolean;
  isConfigured: boolean;
  unlock: (pin: string) => boolean;
  lock: () => void;
}

const PinContext = createContext<PinContextType>({
  isUnlocked: false,
  isConfigured: false,
  unlock: () => false,
  lock: () => {},
});

export const useSecurity = () => useContext(PinContext);

export const PinProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const correctPin = import.meta.env.VITE_APP_PIN;
  const isConfigured = Boolean(correctPin);

  // Auto-unlock if no PIN is configured (so it doesn't break for users who don't want it)
  useEffect(() => {
    if (!isConfigured) {
      setIsUnlocked(true);
    }
  }, [isConfigured]);

  const unlock = useCallback((pin: string) => {
    if (!isConfigured) return true;
    if (pin === correctPin) {
      setIsUnlocked(true);
      // Optional: Store in sessionStorage to persist until tab is closed
      sessionStorage.setItem('elevate_unlocked', 'true');
      return true;
    }
    return false;
  }, [correctPin, isConfigured]);

  const lock = useCallback(() => {
    setIsUnlocked(false);
    sessionStorage.removeItem('elevate_unlocked');
  }, []);

  // Check session storage on mount
  useEffect(() => {
    if (sessionStorage.getItem('elevate_unlocked') === 'true') {
      setIsUnlocked(true);
    }
  }, []);

  return (
    <PinContext.Provider value={{ isUnlocked, isConfigured, unlock, lock }}>
      {children}
    </PinContext.Provider>
  );
};
