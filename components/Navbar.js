import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        setIsLoggedIn(!!token);
    }, []);

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setIsLoggedIn(false);
        navigate('/login');
    };

    const toggleMenu = () => {
        document.querySelector('.nav-links')?.classList.toggle('active');
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="nav-logo">
                    <span className="logo-text">🏛️ GU</span>
                    <span style={{ color: '#c9a84c', fontWeight: 'bold', fontSize: '1.3rem' }}>
                        CampusConnect
                    </span>
                </div>
                <ul className="nav-links" id="navLinks">
                    <li><Link to="/">Home</Link></li>
                    {isLoggedIn ? (
                        <>
                            <li><Link to="/dashboard">Dashboard</Link></li>
                            <li><Link to="/groups">Find Groups</Link></li>
                            <li><Link to="/my-groups">My Groups</Link></li>
                            <li><Link to="/resources">📚 Resources</Link></li>
                            <li><Link to="/create-group">Create Group</Link></li>
                            <li><button onClick={logout} className="logout-btn">Logout</button></li>
                        </>
                    ) : (
                        <>
                            <li><Link to="/login" className="btn-login">Login</Link></li>
                            <li><Link to="/register" className="btn-register">Register</Link></li>
                        </>
                    )}
                </ul>
                <div className="hamburger" onClick={toggleMenu}>
                    <span></span><span></span><span></span>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;