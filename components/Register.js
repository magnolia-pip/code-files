import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../utils/api';

function Register() {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('⏳ Registering...');

        try {
            const data = await api.register({ full_name: fullName, email, password });
            
            if (data.token) {
                setMessage('✅ Registration successful! <a href="/login" style="color: #c9a84c; font-weight: bold;">Login now</a>');
                setFullName('');
                setEmail('');
                setPassword('');
            } else {
                setMessage(`❌ ${data.message}`);
            }
        } catch (error) {
            setMessage('❌ Connection error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            paddingTop: '100px',
            background: "url('/images/inspiration.jpg.jpg') center/cover no-repeat"
        }}>
            <div style={{
                background: '#1565C0',
                padding: '3rem',
                borderRadius: '20px',
                width: '100%',
                maxWidth: '450px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                color: 'white'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                    <div style={{
                        background: '#2d1b69',
                        color: 'white',
                        padding: '0.3rem 1.5rem',
                        borderRadius: '20px',
                        display: 'inline-block',
                        marginBottom: '0.5rem'
                    }}>
                        🏛️ Greenland University
                    </div>
                    <h2 style={{ color: 'white', fontSize: '2rem', margin: '0.3rem 0' }}>CampusConnect</h2>
                    <p style={{ color: '#c9a84c', fontWeight: 'bold', margin: '0' }}>Find. Connect. Collaborate.</p>
                </div>

                <h2 style={{ textAlign: 'center', color: 'white' }}>Join CampusConnect 🎓</h2>
                <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.8)', marginBottom: '2rem' }}>
                    Become part of the Greenland University community
                </p>

                <form onSubmit={handleRegister}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'white' }}>Full Name</label>
                        <input
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="John Doe"
                            style={{ width: '100%', padding: '0.8rem', border: 'none', borderRadius: '10px', fontSize: '1rem' }}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'white' }}>Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@greenland.edu"
                            style={{ width: '100%', padding: '0.8rem', border: 'none', borderRadius: '10px', fontSize: '1rem' }}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'white' }}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Min 6 characters"
                            style={{ width: '100%', padding: '0.8rem', border: 'none', borderRadius: '10px', fontSize: '1rem' }}
                            required
                            minLength="6"
                        />
                    </div>
                    <button
                        type="submit"
                        style={{
                            width: '100%',
                            padding: '1rem',
                            background: '#c9a84c',
                            color: '#2d1b69',
                            border: 'none',
                            borderRadius: '10px',
                            fontSize: '1.1rem',
                            fontWeight: 'bold',
                            cursor: 'pointer'
                        }}
                        disabled={loading}
                    >
                        {loading ? 'Registering...' : 'Join CampusConnect'}
                    </button>
                </form>

                <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                    {message && <div dangerouslySetInnerHTML={{ __html: message }} style={{ color: message.includes('✅') ? '#c9a84c' : '#ff6f00' }} />}
                </div>

                <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'white' }}>
                    Already have an account? <Link to="/login" style={{ color: '#c9a84c', fontWeight: 'bold' }}>Login here</Link>
                </p>
                <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginTop: '1rem' }}>
                    🏛️ By joining, you agree to be part of the Greenland University student community
                </p>
            </div>
        </div>
    );
}

export default Register;