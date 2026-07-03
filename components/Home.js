import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <>
            {/* Hero Section */}
            <section className="hero" style={{
                background: "url('/images/hero-bg.jpg.jpg') center/cover no-repeat",
                minHeight: '60vh'
            }}>
                <div className="hero-content">
                    <h1 style={{
                        fontSize: '4rem',
                        marginBottom: '0.2rem',
                        color: 'white',
                        textShadow: '2px 2px 10px rgba(0,0,0,0.7)'
                    }}>
                        CampusConnect
                    </h1>
                    <p style={{
                        fontSize: '2rem',
                        color: '#c9a84c',
                        fontWeight: '300',
                        marginBottom: '0.5rem',
                        textShadow: '2px 2px 10px rgba(0,0,0,0.7)'
                    }}>
                        Find. Connect. Collaborate.
                    </p>
                    <p style={{
                        fontSize: '1.2rem',
                        color: 'rgba(255,255,255,0.95)',
                        marginBottom: '2rem',
                        textShadow: '2px 2px 10px rgba(0,0,0,0.7)'
                    }}>
                        The official student group platform for Greenland University
                    </p>
                    <div className="hero-buttons">
                        <Link to="/register" className="btn-primary">Get Started</Link>
                        <Link to="/groups" className="btn-secondary">Browse Groups</Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features" style={{ background: '#d4c4f0', padding: '3rem 2rem', borderRadius: '0' }}>
                <h2>Why <span style={{ color: '#c9a84c' }}>CampusConnect</span>?</h2>
                <p style={{ color: '#2d1b69', maxWidth: '600px', margin: '0 auto 2rem' }}>
                    The official student group platform for <strong>Greenland University</strong>
                </p>
                <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
                    <div className="feature-card">
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎓</div>
                        <h3>Find Study Groups</h3>
                        <p>Discover groups by course or unit and join the conversation.</p>
                    </div>
                    <div className="feature-card">
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📚</div>
                        <h3>Browse Schools & Courses</h3>
                        <p>Explore all available schools, courses, and units.</p>
                    </div>
                    <div className="feature-card">
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
                        <h3>Study Resources</h3>
                        <p>Access past papers, books, and notes.</p>
                    </div>
                    <div className="feature-card">
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤝</div>
                        <h3>Collaborate & Learn</h3>
                        <p>Work together with up to 6 members per group.</p>
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="image-gallery" style={{ background: '#d4c4f0', padding: '2rem' }}>
                <h2 style={{ textAlign: 'center', fontSize: '2.2rem', color: '#2d1b69' }}>📸 Campus Life</h2>
                <p style={{ textAlign: 'center', color: '#6b4fa0', marginBottom: '2rem' }}>
                    Connect, collaborate, and succeed together
                </p>
                <div className="gallery-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                    <div className="gallery-item" style={{ height: '300px', overflow: 'hidden', borderRadius: '15px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)' }}>
                        <img src="/images/teamwork.jpg.jpg" alt="Teamwork" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div className="gallery-overlay" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem', background: 'linear-gradient(to top, rgba(45,27,105,0.9), transparent)', color: 'white' }}>
                            <h3>🤝 Teamwork</h3>
                            <p>Collaborate with fellow students</p>
                        </div>
                    </div>
                    <div className="gallery-item" style={{ height: '300px', overflow: 'hidden', borderRadius: '15px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)' }}>
                        <img src="/images/groupwork.jpg.jpg" alt="Group study" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div className="gallery-overlay" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem', background: 'linear-gradient(to top, rgba(45,27,105,0.9), transparent)', color: 'white' }}>
                            <h3>👥 Group Study</h3>
                            <p>Learn together, succeed together</p>
                        </div>
                    </div>
                    <div className="gallery-item" style={{ height: '300px', overflow: 'hidden', borderRadius: '15px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)' }}>
                        <img src="/images/library.jpg.jpg" alt="Library" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div className="gallery-overlay" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem', background: 'linear-gradient(to top, rgba(45,27,105,0.9), transparent)', color: 'white' }}>
                            <h3>📚 Library</h3>
                            <p>Access past papers and resources</p>
                        </div>
                    </div>
                    <div className="gallery-item" style={{ height: '300px', overflow: 'hidden', borderRadius: '15px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)' }}>
                        <img src="/images/campus.jpg.jpg" alt="Campus" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div className="gallery-overlay" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem', background: 'linear-gradient(to top, rgba(45,27,105,0.9), transparent)', color: 'white' }}>
                            <h3>🏛️ Our Campus</h3>
                            <p>Greenland University</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>🏛️ Greenland University</h3>
                        <h4 style={{ color: '#c9a84c' }}>CampusConnect</h4>
                        <p style={{ color: '#c9a84c', fontWeight: '300' }}>Find. Connect. Collaborate.</p>
                        <p style={{ color: '#d0c8e0', marginTop: '0.5rem' }}>The official student group platform</p>
                    </div>
                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <Link to="/">🏠 Home</Link>
                        <Link to="/dashboard">📊 Dashboard</Link>
                        <Link to="/groups">🔍 Find Groups</Link>
                        <Link to="/my-groups">👥 My Groups</Link>
                        <Link to="/resources">📚 Resources</Link>
                        <Link to="/create-group">➕ Create Group</Link>
                    </div>
                    <div className="footer-section">
                        <h4>Contact Us</h4>
                        <p>📧 support@campusconnect.edu</p>
                        <p>📱 +254 700 123 456</p>
                        <p>📍 Greenland University</p>
                        <p>🏛️ Nairobi, Kenya</p>
                    </div>
                    <div className="footer-section">
                        <h4>Follow Us</h4>
                        <div className="footer-social">
                            <a href="#">📘</a>
                            <a href="#">🐦</a>
                            <a href="#">📸</a>
                            <a href="#">💼</a>
                        </div>
                        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#a090b8' }}>
                            🎓 Empowering students to succeed together
                        </p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2026 Greenland University - CampusConnect. All rights reserved.</p>
                    <p style={{ fontSize: '0.8rem', color: '#6b5a8a' }}>Built with 💜 for students</p>
                </div>
            </footer>
        </>
    );
}

export default Home;