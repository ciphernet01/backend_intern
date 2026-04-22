import React from 'react';
import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';

const Navbar = ({ isAuthenticated, user, onLogout }) => {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <Layers size={24} color="#3b82f6" />
        TaskFlow
      </Link>
      <div className="nav-links">
        {isAuthenticated ? (
          <>
            <span style={{ color: 'var(--text-secondary)' }}>
              Logged in as <strong style={{ color: 'var(--text-primary)' }}>{user?.username}</strong>
              {user?.role === 'admin' && <span className="badge badge-admin" style={{ marginLeft: 8 }}>Admin</span>}
            </span>
            <button onClick={onLogout} className="btn btn-secondary">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-secondary">Login</Link>
            <Link to="/register" className="btn btn-primary">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
