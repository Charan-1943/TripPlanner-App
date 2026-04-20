import { v4 as uuidv4 } from 'uuid';

const TRIPS_COLLECTION = 'mockTrips';

const readTrips = () => JSON.parse(localStorage.getItem(TRIPS_COLLECTION) || '[]');
const writeTrips = (data) => localStorage.setItem(TRIPS_COLLECTION, JSON.stringify(data));

export const dbService = {
  async getTrips(userId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const allTrips = readTrips();
        const userTrips = allTrips.filter(t => t.userId === userId);
        resolve(userTrips);
      }, 500);
    });
  },

  async getTripById(tripId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const match = readTrips().find(t => t.id === tripId);
        resolve(match || null);
      }, 300);
    });
  },

  async createTrip(userId, tripData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newTrip = {
          id: uuidv4(),
          userId,
          createdAt: new Date().toISOString(),
          budget: 0,
          expenses: [],
          itinerary: [],
          documents: [],
          ...tripData
        };
        const allTrips = readTrips();
        allTrips.push(newTrip);
        writeTrips(allTrips);
        resolve(newTrip);
      }, 600);
    });
  },

  async updateTrip(tripId, updates) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const allTrips = readTrips();
        const index = allTrips.findIndex(t => t.id === tripId);
        if (index > -1) {
          allTrips[index] = { ...allTrips[index], ...updates };
          writeTrips(allTrips);
          resolve(allTrips[index]);
        } else {
          reject(new Error("Trip not found"));
        }
      }, 400);
    });
  },

  async deleteTrip(tripId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        let allTrips = readTrips();
        allTrips = allTrips.filter(t => t.id !== tripId);
        writeTrips(allTrips);
        resolve(true);
      }, 500);
    });
  }
};
