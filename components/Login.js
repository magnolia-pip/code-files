import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../utils/api';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('⏳ Logging in...');

        try {
            const data = await api.login({ email, password });
            
            if (data.token) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                setMessage('✅ Login successful! Redirecting...');
                setTimeout(() => navigate('/dashboard'), 500);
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
            background: "#000000 url('/images/graduation.jpg.jpg') center/cover no-repeat"
        }}>
            <div style={{
                background: 'white',
                padding: '3rem',
                borderRadius: '20px',
                width: '100%',
                maxWidth: '450px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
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
                    <h2 style={{ color: '#2d1b69', fontSize: '2rem', margin: '0.3rem 0' }}>CampusConnect</h2>
                    <p style={{ color: '#c9a84c', fontWeight: 'bold', margin: '0' }}>Find. Connect. Collaborate.</p>
                </div>

                <h2 style={{ textAlign: 'center' }}>Welcome Back! 👋</h2>
                <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>Login to your account</p>

                <form onSubmit={handleLogin}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500' }}>Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="james.ochieng@greenland.ac.ke"
                            style={{ width: '100%', padding: '0.8rem', border: '2px solid #ddd', borderRadius: '10px', fontSize: '1rem' }}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500' }}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            style={{ width: '100%', padding: '0.8rem', border: '2px solid #ddd', borderRadius: '10px', fontSize: '1rem' }}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        style={{
                            width: '100%',
                            padding: '1rem',
                            background: '#2d1b69',
                            color: 'white',
                            border: 'none',
                            borderRadius: '10px',
                            fontSize: '1.1rem',
                            fontWeight: 'bold',
                            cursor: 'pointer'
                        }}
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                    {message && <p style={{ color: message.includes('✅') ? 'green' : message.includes('⏳') ? '#6b4fa0' : 'red' }}>{message}</p>}
                </div>

                <p style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                    Don't have an account? <Link to="/register" style={{ color: '#2d1b69', fontWeight: 'bold' }}>Register here</Link>
                </p>
                <p style={{ textAlign: 'center', color: '#999', fontSize: '0.8rem', marginTop: '1rem' }}>
                    🏛️ Greenland University • Official Student Platform
                </p>
            </div>
        </div>
    );
}

export default Login;