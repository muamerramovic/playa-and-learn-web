import { useState, useEffect } from 'react';

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  notes?: string;
  createdAt: string;
}

const STORAGE_KEY = 'clients';

export function useClients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setClients(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading clients:', error);
      }
    }
    setLoading(false);
  }, []);

  const save = (data: Client[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setClients(data);
  };

  const addClient = (client: Omit<Client, 'id' | 'createdAt'>) => {
    const newClient: Client = {
      ...client,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    save([...clients, newClient]);
    return newClient;
  };

  const updateClient = (id: string, updates: Partial<Client>) => {
    const updated = clients.map(c => c.id === id ? { ...c, ...updates } : c);
    save(updated);
  };

  const deleteClient = (id: string) => {
    save(clients.filter(c => c.id !== id));
  };

  return {
    clients,
    loading,
    addClient,
    updateClient,
    deleteClient,
  };
}
