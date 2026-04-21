import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

interface PinContextType {
  isUnlocked: boolean;
  isConfigured: boolean;
  verifyPin: (pin: string) => boolean;
  grantAccess: () => void;
  lock: () => void;
}

const PinContext = createContext<PinContextType>({
  isUnlocked: false,
  isConfigured: false,
  verifyPin: () => false,
  grantAccess: () => {},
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

  // Check session storage on mount
  useEffect(() => {
    if (sessionStorage.getItem('elevate_unlocked') === 'true') {
      setIsUnlocked(true);
    }
  }, []);

  const verifyPin = useCallback((pin: string) => {
    if (!isConfigured) return true;
    return pin === correctPin;
  }, [correctPin, isConfigured]);

  const grantAccess = useCallback(() => {
    setIsUnlocked(true);
    sessionStorage.setItem('elevate_unlocked', 'true');
  }, []);

  const lock = useCallback(() => {
    setIsUnlocked(false);
    sessionStorage.removeItem('elevate_unlocked');
  }, []);

  return (
    <PinContext.Provider value={{ isUnlocked, isConfigured, verifyPin, grantAccess, lock }}>
      {children}
    </PinContext.Provider>
  );
};
