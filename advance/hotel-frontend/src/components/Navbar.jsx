import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <Link to="/" className="logo">LuxeStays<span style={{color:'var(--accent)'}}>.</span></Link>
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/hotels">Hotels</Link>
                <Link to="/admin" style={{color: 'var(--danger)', fontWeight: 'bold'}}>Admin⚡</Link>
                {user ? (
                    <>
                        <Link to="/bookings">My Bookings</Link>
                        <button onClick={handleLogout} className="nav-btn">Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register" className="nav-btn">Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
