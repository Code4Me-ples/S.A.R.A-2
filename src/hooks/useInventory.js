import { useState, useEffect } from 'react';

const STORAGE_KEY = 'sara_inventory';

export const useInventory = () => {
  const [inventory, setInventory] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(inventory));
  }, [inventory]);

  const addItem = (item) => {
    setInventory((prev) => [...prev, { ...item, id: crypto.randomUUID() }]);
  };

  const removeItem = (id) => {
    setInventory((prev) => prev.filter((item) => item.id !== id));
  };

  return { inventory, addItem, removeItem };
};
