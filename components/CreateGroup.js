import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, getToken } from '../utils/api';

function CreateGroup() {
    const [schools, setSchools] = useState([]);
    const [courses, setCourses] = useState([]);
    const [units, setUnits] = useState([]);
    const [selectedSchool, setSelectedSchool] = useState('');
    const [selectedCourse, setSelectedCourse] = useState('');
    const [selectedUnit, setSelectedUnit] = useState('');
    const [groupName, setGroupName] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const token = getToken();
        if (!token) {
            navigate('/login');
            return;
        }
        loadSchools();
    }, [navigate]);

    // ============================================
    // LOAD SCHOOLS
    // ============================================
    const loadSchools = async () => {
        try {
            console.log('🔄 Loading schools...');
            const data = await api.getSchools();
            console.log('✅ Schools loaded:', data);
            
            if (data.schools && data.schools.length > 0) {
                setSchools(data.schools);
            } else {
                setError('No schools found in the database.');
            }
        } catch (error) {
            console.error('❌ Error loading schools:', error);
            setError('Failed to load schools. Please make sure the backend is running.');
        }
    };

    // ============================================
    // LOAD COURSES - Uses selectedSchool directly
    // ============================================
    const loadCourses = async (schoolId) => {
        setCourses([]);
        setUnits([]);
        setSelectedCourse('');
        setSelectedUnit('');
        setError('');
        
        if (!schoolId) {
            console.log('⚠️ No school ID provided');
            return;
        }
        
        try {
            console.log(`🔄 Loading courses for school ${schoolId}...`);
            const data = await api.getCourses(schoolId);
            console.log('✅ Courses loaded:', data);
            
            if (data.courses && data.courses.length > 0) {
                setCourses(data.courses);
            } else {
                setError('No courses found for this school.');
            }
        } catch (error) {
            console.error('❌ Error loading courses:', error);
            setError('Failed to load courses. Please try again.');
        }
    };

    // ============================================
    // LOAD UNITS - Uses selectedCourse directly
    // ============================================
    const loadUnits = async (courseId) => {
        setUnits([]);
        setSelectedUnit('');
        setError('');
        
        if (!courseId) {
            console.log('⚠️ No course ID provided');
            return;
        }
        
        try {
            console.log(`🔄 Loading units for course ${courseId}...`);
            const data = await api.getUnits(courseId);
            console.log('✅ Units loaded:', data);
            
            if (data.units && data.units.length > 0) {
                setUnits(data.units);
            } else {
                setError('No units found for this course.');
            }
        } catch (error) {
            console.error('❌ Error loading units:', error);
            setError('Failed to load units. Please try again.');
        }
    };

    // ============================================
    // HANDLE DROPDOWN CHANGES
    // ============================================
    const handleSchoolChange = (e) => {
        const value = e.target.value;
        console.log('📌 School selected:', value);
        setSelectedSchool(value);
        setSelectedCourse('');
        setSelectedUnit('');
        setCourses([]);
        setUnits([]);
        setError('');
        setMessage('');
        
        if (value) {
            loadCourses(value);
        }
    };

    const handleCourseChange = (e) => {
        const value = e.target.value;
        console.log('📌 Course selected:', value);
        setSelectedCourse(value);
        setSelectedUnit('');
        setUnits([]);
        setError('');
        setMessage('');
        
        if (value) {
            loadUnits(value);
        }
    };

    const handleUnitChange = (e) => {
        const value = e.target.value;
        console.log('📌 Unit selected:', value);
        setSelectedUnit(value);
        setError('');
        setMessage('');
    };

    // ============================================
    // CREATE GROUP
    // ============================================
    const handleCreateGroup = async (e) => {
        e.preventDefault();
        
        if (!selectedUnit || !groupName) {
            setError('❌ Please select a unit and enter a group name');
            return;
        }
        
        setLoading(true);
        setError('');
        setMessage('⏳ Creating group...');
        
        try {
            console.log('🔄 Creating group...');
            const data = await api.createGroup(selectedUnit, groupName);
            console.log('✅ Create group response:', data);
            
            if (data.group) {
                setMessage('✅ Group created successfully!');
                setGroupName('');
                setSelectedSchool('');
                setSelectedCourse('');
                setSelectedUnit('');
                setCourses([]);
                setUnits([]);
                loadSchools();
                
                // Show success message with link
                setTimeout(() => {
                    setMessage('✅ Group created successfully! <a href="/my-groups" style="color:#2d1b69;font-weight:bold;">View my groups</a>');
                }, 500);
            } else {
                setError(`❌ ${data.message || 'Failed to create group'}`);
                setMessage('');
            }
        } catch (error) {
            console.error('❌ Error creating group:', error);
            setError('❌ Connection error. Please try again.');
            setMessage('');
        } finally {
            setLoading(false);
        }
    };

    // ============================================
    // RENDER
    // ============================================
    return (
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '2rem', paddingTop: '100px', minHeight: '100vh' }}>
            <div style={{ background: 'white', padding: '3rem', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }}>
                <div style={{ background: '#2d1b69', color: 'white', padding: '0.2rem 1.5rem', borderRadius: '20px', display: 'inline-block', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    🏛️ Greenland University
                </div>
                <h2 style={{ color: '#2d1b69' }}>➕ Create New Group</h2>
                <p style={{ color: '#6b4fa0', marginBottom: '2rem' }}>Start a new study group for any course unit</p>

                {/* Error Message */}
                {error && (
                    <div style={{
                        background: '#ffebee',
                        color: '#c62828',
                        padding: '0.8rem',
                        borderRadius: '10px',
                        marginBottom: '1rem',
                        border: '1px solid #ffcdd2'
                    }}>
                        {error}
                    </div>
                )}

                {/* Success Message */}
                {message && (
                    <div style={{
                        background: '#e8f5e9',
                        color: '#2e7d32',
                        padding: '0.8rem',
                        borderRadius: '10px',
                        marginBottom: '1rem',
                        border: '1px solid #c8e6c9'
                    }}>
                        <div dangerouslySetInnerHTML={{ __html: message }} />
                    </div>
                )}

                <form onSubmit={handleCreateGroup}>
                    {/* School Dropdown */}
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>
                            🏫 Select School
                        </label>
                        <select
                            value={selectedSchool}
                            onChange={handleSchoolChange}
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                border: '2px solid #ddd',
                                borderRadius: '10px',
                                fontSize: '1rem',
                                backgroundColor: 'white',
                                cursor: 'pointer'
                            }}
                            required
                        >
                            <option value="">-- Select a School --</option>
                            {schools.map(school => (
                                <option key={school.id} value={school.id}>
                                    {school.name}
                                </option>
                            ))}
                        </select>
                        {schools.length === 0 && !error && (
                            <p style={{ color: '#999', fontSize: '0.9rem', marginTop: '0.3rem' }}>
                                ⏳ Loading schools...
                            </p>
                        )}
                    </div>

                    {/* Course Dropdown */}
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>
                            📚 Select Course
                        </label>
                        <select
                            value={selectedCourse}
                            onChange={handleCourseChange}
                            disabled={!selectedSchool}
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                border: '2px solid #ddd',
                                borderRadius: '10px',
                                fontSize: '1rem',
                                backgroundColor: selectedSchool ? 'white' : '#f5f5f5',
                                cursor: selectedSchool ? 'pointer' : 'not-allowed',
                                opacity: selectedSchool ? 1 : 0.6
                            }}
                            required
                        >
                            <option value="">-- Select a Course --</option>
                            {courses.map(course => (
                                <option key={course.id} value={course.id}>
                                    {course.name}
                                </option>
                            ))}
                        </select>
                        {selectedSchool && courses.length === 0 && !error && (
                            <p style={{ color: '#999', fontSize: '0.9rem', marginTop: '0.3rem' }}>
                                ⏳ Loading courses...
                            </p>
                        )}
                    </div>

                    {/* Unit Dropdown */}
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>
                            📖 Select Unit
                        </label>
                        <select
                            value={selectedUnit}
                            onChange={handleUnitChange}
                            disabled={!selectedCourse}
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                border: '2px solid #ddd',
                                borderRadius: '10px',
                                fontSize: '1rem',
                                backgroundColor: selectedCourse ? 'white' : '#f5f5f5',
                                cursor: selectedCourse ? 'pointer' : 'not-allowed',
                                opacity: selectedCourse ? 1 : 0.6
                            }}
                            required
                        >
                            <option value="">-- Select a Unit --</option>
                            {units.map(unit => (
                                <option key={unit.id} value={unit.id}>
                                    {unit.name}
                                </option>
                            ))}
                        </select>
                        {selectedCourse && units.length === 0 && !error && (
                            <p style={{ color: '#999', fontSize: '0.9rem', marginTop: '0.3rem' }}>
                                ⏳ Loading units...
                            </p>
                        )}
                    </div>

                    {/* Group Name Input */}
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>
                            📝 Group Name
                        </label>
                        <input
                            type="text"
                            value={groupName}
                            onChange={(e) => setGroupName(e.target.value)}
                            placeholder="e.g., Cybersecurity Study Group"
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                border: '2px solid #ddd',
                                borderRadius: '10px',
                                fontSize: '1rem'
                            }}
                            required
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            width: '100%',
                            padding: '1rem',
                            background: loading ? '#ccc' : '#c9a84c',
                            color: loading ? '#666' : '#2d1b69',
                            border: 'none',
                            borderRadius: '10px',
                            fontSize: '1.1rem',
                            fontWeight: 'bold',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            transition: 'all 0.3s'
                        }}
                    >
                        {loading ? '⏳ Creating...' : '🚀 Create Group'}
                    </button>
                </form>

                <p style={{ textAlign: 'center', color: '#999', fontSize: '0.85rem', marginTop: '1.5rem' }}>
                    ⚡ Groups have a maximum of 6 members
                </p>
            </div>
        </div>
    );
}

export default CreateGroup;