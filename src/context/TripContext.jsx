import React, { createContext, useState, useContext, useCallback } from 'react';
import { dbService } from '../services/dbService';
import { useAuth } from './AuthContext';

const TripContext = createContext();

export const useTrips = () => useContext(TripContext);

export const TripProvider = ({ children }) => {
  const { user } = useAuth();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchTrips = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await dbService.getTrips(user.id);
      setTrips(data);
    } catch (error) {
      console.error("Failed to fetch trips:", error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  const addTrip = async (tripData) => {
    if (!user) return null;
    try {
      const newTrip = await dbService.createTrip(user.id, tripData);
      setTrips(prev => [...prev, newTrip]);
      return newTrip;
    } catch (error) {
      console.error("Failed to add trip:", error);
      throw error;
    }
  };

  const updateTrip = async (tripId, updates) => {
    try {
      const updatedTrip = await dbService.updateTrip(tripId, updates);
      setTrips(prev => prev.map(t => t.id === tripId ? updatedTrip : t));
      return updatedTrip;
    } catch (error) {
      console.error("Failed to update trip:", error);
      throw error;
    }
  };

  const removeTrip = async (tripId) => {
    try {
      await dbService.deleteTrip(tripId);
      setTrips(prev => prev.filter(t => t.id !== tripId));
    } catch (error) {
      console.error("Failed to remove trip:", error);
      throw error;
    }
  };

  const value = {
    trips,
    loading,
    fetchTrips,
    addTrip,
    updateTrip,
    removeTrip
  };

  return (
    <TripContext.Provider value={value}>
      {children}
    </TripContext.Provider>
  );
};
