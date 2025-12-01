import React, { createContext, useContext, useState } from 'react';

interface MagnifyContextType {
  isMagnified: boolean;
  toggleMagnify: () => void;
  textScale: number;
}

const MagnifyContext = createContext<MagnifyContextType | undefined>(undefined);

export const MagnifyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMagnified, setIsMagnified] = useState(false);

  const toggleMagnify = () => {
    setIsMagnified(prev => !prev);
  };

  const textScale = isMagnified ? 1.3 : 1;

  return (
    <MagnifyContext.Provider value={{ isMagnified, toggleMagnify, textScale }}>
      {children}
    </MagnifyContext.Provider>
  );
};

export const useMagnify = () => {
  const context = useContext(MagnifyContext);
  if (!context) {
    throw new Error('useMagnify must be used within MagnifyProvider');
  }
  return context;
};
