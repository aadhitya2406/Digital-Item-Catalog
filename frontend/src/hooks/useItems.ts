import { useState, useEffect } from 'react';
import { apiClient } from '../api/client';
import { Item } from '../types';

export const useItems = (search?: string, category?: string) => {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await apiClient.getItems(search, category);
        setItems(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch items');
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [search, category]);

  return { items, loading, error };
};