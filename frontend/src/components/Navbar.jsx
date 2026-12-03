import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PenSquare, LogOut, LogIn, BookOpen } from 'lucide-react';
import { useAuth } from '../AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <BookOpen size={22} />
          <span>TechAlpha Blog</span>
        </Link>

        <nav className="nav-actions">
          {user ? (
            <>
              <span className="user-pill">Hi, {user.name}</span>
              <Link to="/create" className="btn btn-primary">
                <PenSquare size={16} />
                Write Post
              </Link>
              <button onClick={handleLogout} className="btn btn-outline">
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">
                <LogIn size={16} />
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Get Started
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
