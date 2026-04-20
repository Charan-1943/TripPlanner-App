import React from 'react';
import { Link } from 'react-router-dom';
import { Map, PlaneTakeoff, Wallet, FileText } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="container">
      <div className="hero-section">
        <h1 className="text-h1 mb-4">
          Plan Your Next Adventure with <span className="text-gradient">SmartPlanner</span>
        </h1>
        <p className="hero-subtitle text-h3 mb-8">
          The ultimate intelligent travel companion. Seamlessly manage your itineraries, track expenses, and organize essential documents all in one beautiful place.
        </p>
        <Link to="/auth?mode=register" className="btn btn-primary hero-cta">
          Start Planning for Free <PlaneTakeoff size={24} />
        </Link>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <div className="feature-icon" style={{ background: 'rgba(201, 179, 125, 0.18)', color: 'var(--primary)' }}>
            <Map size={32} />
          </div>
          <h3 className="text-h3 mb-4">Smart Itineraries</h3>
          <p className="text-muted-soft">Build day-by-day schedules visually. Never miss a landmark or reservation again.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon" style={{ background: 'rgba(243, 229, 200, 0.18)', color: 'var(--secondary)' }}>
            <Wallet size={32} />
          </div>
          <h3 className="text-h3 mb-4">Budget Tracker</h3>
          <p className="text-muted-soft">Keep your travel expenses in check. Set limits and visualize your spending in real-time.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon" style={{ background: 'rgba(124, 196, 160, 0.16)', color: 'var(--success)' }}>
            <FileText size={32} />
          </div>
          <h3 className="text-h3 mb-4">Document Vault</h3>
          <p className="text-muted-soft">Your passports, visas, and tickets firmly organized. Be ready at every checkpoint.</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
