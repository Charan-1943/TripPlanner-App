import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Plane, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      height: '80px',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      background: 'rgba(9, 8, 13, 0.88)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--glass-border)',
      zIndex: 1000
    }}>
      <div className="container flex items-center justify-between" style={{ width: '100%' }}>
        <Link to="/" className="flex items-center gap-2" style={{ textDecoration: 'none', color: 'var(--text-main)' }}>
          <div style={{ background: 'var(--primary)', padding: '8px', borderRadius: '8px', display: 'flex' }}>
            <Plane size={24} color="white" />
          </div>
          <span className="text-h3">SmartPlanner</span>
        </Link>
        
        <div>
          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/dashboard" className="text-muted" style={{ textDecoration: 'none' }}>Dashboard</Link>
              <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>{user.name || user.email.split('@')[0]}</span>
              <button className="btn btn-outline" style={{ padding: '8px 16px' }} onClick={handleLogout}>
                <LogOut size={16} /> Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/auth" className="btn btn-outline">Log in</Link>
              <Link to="/auth?mode=register" className="btn btn-primary">Sign up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
