import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, getToken } from '../utils/api';

function Dashboard() {
    const [user, setUser] = useState(null);
    const [groups, setGroups] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const token = getToken();
        if (!token) {
            navigate('/login');
            return;
        }

        const fetchDashboard = async () => {
            try {
                const userData = await api.getCurrentUser();
                setUser(userData.user);

                const groupsData = await api.getMyGroups();
                setGroups(groupsData.groups || []);
            } catch (error) {
                console.error('Error loading dashboard:', error);
                if (error.message.includes('401')) {
                    navigate('/login');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, [navigate]);

    if (loading) {
        return (
            <div style={{ paddingTop: '100px', textAlign: 'center' }}>
                <p style={{ color: '#6b4fa0' }}>⏳ Loading dashboard...</p>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem', paddingTop: '100px', minHeight: '100vh' }}>
            <h1 style={{ color: '#2d1b69' }}>📊 Dashboard</h1>
            <p style={{ color: '#6b4fa0' }}>Welcome back, {user?.full_name || 'Student'}! 🎓</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
                <div style={{ background: 'white', padding: '1.5rem', borderRadius: '15px', textAlign: 'center' }}>
                    <h3 style={{ color: '#2d1b69' }}>{groups.length}</h3>
                    <p style={{ color: '#6b4fa0' }}>My Groups</p>
                </div>
            </div>

            <h2 style={{ color: '#2d1b69', marginTop: '2rem' }}>👥 My Groups</h2>
            <div id="myGroupsList">
                {groups.length === 0 ? (
                    <div style={{ background: 'white', padding: '2rem', borderRadius: '15px', textAlign: 'center' }}>
                        <p style={{ color: '#666' }}>You haven't joined any groups yet.</p>
                        <Link to="/groups" style={{ color: '#2d1b69', fontWeight: 'bold' }}>Find Groups</Link>
                    </div>
                ) : (
                    groups.map(group => (
                        <div key={group.id} style={{ background: 'white', padding: '1.5rem', borderRadius: '15px', marginBottom: '1rem', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                            <h3 style={{ color: '#2d1b69' }}>{group.name}</h3>
                            <p style={{ color: '#6b4fa0' }}>📚 {group.unit_name || 'Unit'}</p>
                            <p>👥 {group.member_count || 0} members</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Dashboard;