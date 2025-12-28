import React, { createContext, useContext, useState, ReactNode } from 'react';
import { HistoryItem } from '../types';

interface HistoryContextType {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  items: HistoryItem[];
  addToHistory: (item: Omit<HistoryItem, 'id' | 'timestamp'>) => void;
  clearHistory: () => void;
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

export const HistoryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState<HistoryItem[]>([]);

  const addToHistory = (newItem: Omit<HistoryItem, 'id' | 'timestamp'>) => {
    const item: HistoryItem = {
      ...newItem,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    };
    setItems((prev) => [item, ...prev]);
  };

  const clearHistory = () => {
    setItems([]);
  };

  return (
    <HistoryContext.Provider value={{ isOpen, setIsOpen, items, addToHistory, clearHistory }}>
      {children}
    </HistoryContext.Provider>
  );
};

export const useHistory = () => {
  const context = useContext(HistoryContext);
  if (!context) {
    throw new Error('useHistory must be used within a HistoryProvider');
  }
  return context;
};