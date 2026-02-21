import { useState, useEffect } from 'react';

export interface Reservation {
  id: string;
  clientName: string;
  date: string;
  time: string;
  duration: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  amount: number;
  notes?: string;
}

const STORAGE_KEY = 'reservations';

export function useReservations() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  // Učitaj iz localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setReservations(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading reservations:', error);
      }
    }
    setLoading(false);
  }, []);

  // Spremi u localStorage
  const save = (data: Reservation[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setReservations(data);
  };

  const addReservation = (reservation: Omit<Reservation, 'id'>) => {
    const newReservation: Reservation = {
      ...reservation,
      id: Date.now().toString(),
    };
    save([...reservations, newReservation]);
    return newReservation;
  };

  const updateReservation = (id: string, updates: Partial<Reservation>) => {
    const updated = reservations.map(r => r.id === id ? { ...r, ...updates } : r);
    save(updated);
  };

  const deleteReservation = (id: string) => {
    save(reservations.filter(r => r.id !== id));
  };

  return {
    reservations,
    loading,
    addReservation,
    updateReservation,
    deleteReservation,
  };
}
