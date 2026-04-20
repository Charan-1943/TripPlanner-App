import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { dbService } from '../services/dbService';
import { MapPin, Calendar as CalendarIcon, ArrowLeft } from 'lucide-react';
import ItineraryBuilder from '../components/trips/ItineraryBuilder';
import BudgetManager from '../components/trips/BudgetManager';
import DocumentTracker from '../components/trips/DocumentTracker';
import { useTrips } from '../context/TripContext';

const TripDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateTrip } = useTrips();
  const [trip, setTrip] = useState(null);
  const [activeTab, setActiveTab] = useState('itinerary');

  useEffect(() => {
    const fetchTrip = async () => {
      const data = await dbService.getTripById(id);
      if (data) setTrip(data);
    };
    fetchTrip();
  }, [id]);

  const handleUpdate = async (updates) => {
    const updated = await updateTrip(id, updates);
    setTrip(updated);
  };

  if (!trip) return <div className="container text-center mt-8">Loading trip details...</div>;

  const TabButton = ({ name, label }) => (
    <button 
      className={`tab-button ${activeTab === name ? 'active' : ''}`}
      onClick={() => setActiveTab(name)}
    >
      {label}
    </button>
  );

  return (
    <div className="container">
      <button className="btn btn-outline mb-6" onClick={() => navigate('/dashboard')} style={{ padding: '8px 16px' }}>
        <ArrowLeft size={16} /> Back to Dashboard
      </button>

      <div className="glass-panel p-6 mb-8" style={{ background: 'linear-gradient(135deg, rgba(201, 179, 125, 0.12), rgba(247, 244, 239, 0.14))' }}>
        <h1 className="text-h1 mb-2">{trip.destination}</h1>
        <div className="flex gap-4 text-muted-soft">
          <div className="flex items-center gap-1"><CalendarIcon size={18} /> {trip.startDate || 'Dates TBD'}</div>
        </div>
      </div>

      <div className="tab-list mb-6">
        <TabButton name="itinerary" label="Itinerary" />
        <TabButton name="budget" label="Budget" />
        <TabButton name="documents" label="Documents" />
      </div>

      <div className="glass-panel p-6">
        {activeTab === 'itinerary' && <ItineraryBuilder trip={trip} onUpdate={handleUpdate} />}
        {activeTab === 'budget' && <BudgetManager trip={trip} onUpdate={handleUpdate} />}
        {activeTab === 'documents' && <DocumentTracker trip={trip} onUpdate={handleUpdate} />}
      </div>
    </div>
  );
};

export default TripDetails;
