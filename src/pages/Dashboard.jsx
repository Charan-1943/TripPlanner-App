import React, { useEffect, useState } from 'react';
import { useTrips } from '../context/TripContext';
import TripCard from '../components/trips/TripCard';
import { Plus } from 'lucide-react';

const Dashboard = () => {
  const { trips, fetchTrips, loading, addTrip } = useTrips();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('');

  useEffect(() => {
    fetchTrips();
  }, [fetchTrips]);

  const handleCreateTrip = async (e) => {
    e.preventDefault();
    if (!destination) return;
    await addTrip({ destination, startDate });
    setIsModalOpen(false);
    setDestination('');
    setStartDate('');
  };

  return (
    <div className="container">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-h2">My Trips</h1>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={20} /> New Trip
        </button>
      </div>

      {loading ? (
        <div className="text-center text-muted mt-8">Loading trips...</div>
      ) : trips.length === 0 ? (
        <div className="glass-panel p-8 text-center mt-8 card-panel">
          <div className="text-muted-soft mb-4">No trips planned yet.</div>
          <button className="btn btn-outline" onClick={() => setIsModalOpen(true)}>Plan your first trip</button>
        </div>
      ) : (
        <div className="grid trip-grid">
          {trips.map(trip => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="glass-panel p-6 modal-panel">
            <h2 className="text-h3 mb-4">Create New Trip</h2>
            <form onSubmit={handleCreateTrip} className="flex flex-col gap-4">
              <div>
                <label className="form-label">Destination</label>
                <input type="text" className="glass-input" value={destination} onChange={e => setDestination(e.target.value)} required placeholder="e.g., Paris, France" />
              </div>
              <div>
                <label className="form-label">Start Date</label>
                <input type="date" className="glass-input" value={startDate} onChange={e => setStartDate(e.target.value)} />
              </div>
              <div className="flex gap-4 mt-2">
                <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
