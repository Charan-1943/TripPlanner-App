import React from 'react';
import { format } from 'date-fns';
import { MapPin, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const TripCard = ({ trip }) => {
  return (
    <Link to={`/trip/${trip.id}`} className="trip-card glass-panel">
      <div className="trip-image">
         <img src={`https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800&auto=format&fit=crop`} 
              alt={trip.destination} 
              style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} 
              onError={(e) => { e.target.style.display = 'none'; }} />
         <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px', background: 'linear-gradient(transparent, rgba(9, 8, 13, 0.94))' }}>
           <h3 className="text-h3 trip-title">{trip.destination}</h3>
         </div>
      </div>
      <div className="p-4 grid gap-2 card-panel trip-info">
        <div className="flex items-center gap-2 text-muted-soft text-sm">
          <Calendar size={16} />
          <span>{trip.startDate ? format(new Date(trip.startDate), 'MMM d, yyyy') : 'No dates set'}</span>
        </div>
      </div>
    </Link>
  );
};
export default TripCard;
