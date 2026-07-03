import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, getToken } from '../utils/api';

function Groups() {
    const [schools, setSchools] = useState([]);
    const [courses, setCourses] = useState([]);
    const [units, setUnits] = useState([]);
    const [groups, setGroups] = useState([]);
    const [selectedSchool, setSelectedSchool] = useState('');
    const [selectedCourse, setSelectedCourse] = useState('');
    const [selectedUnit, setSelectedUnit] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // Check if user is logged in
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
        // Reset dependent dropdowns
        setCourses([]);
        setUnits([]);
        setGroups([]);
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
        // Reset dependent dropdowns
        setUnits([]);
        setGroups([]);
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
    // LOAD GROUPS - Uses selectedUnit directly
    // ============================================
    const loadGroups = async (unitId) => {
        setGroups([]);
        setError('');
        
        if (!unitId) {
            console.log('⚠️ No unit ID provided');
            return;
        }
        
        setLoading(true);
        
        try {
            console.log(`🔄 Loading groups for unit ${unitId}...`);
            const data = await api.getGroupsByUnit(unitId);
            console.log('✅ Groups loaded:', data);
            
            if (data.groups && data.groups.length > 0) {
                setGroups(data.groups);
            } else {
                setError('No groups found for this unit. Be the first to create one!');
            }
        } catch (error) {
            console.error('❌ Error loading groups:', error);
            setError('Failed to load groups. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // ============================================
    // JOIN GROUP
    // ============================================
    const joinGroup = async (groupId) => {
        try {
            console.log(`🔄 Joining group ${groupId}...`);
            const data = await api.joinGroup(groupId);
            console.log('✅ Join response:', data);
            
            if (data.message) {
                alert('✅ Successfully joined the group!');
                // Reload groups to update member count
                loadGroups(selectedUnit);
            } else {
                alert(`❌ ${data.message || 'Failed to join group'}`);
            }
        } catch (error) {
            console.error('❌ Error joining group:', error);
            alert('❌ Error joining group. Please try again.');
        }
    };

    // ============================================
    // HANDLE DROPDOWN CHANGES - FIXED!
    // ============================================
    const handleSchoolChange = (e) => {
        const value = e.target.value;
        console.log('📌 School selected:', value);
        setSelectedSchool(value);
        setSelectedCourse('');
        setSelectedUnit('');
        setCourses([]);
        setUnits([]);
        setGroups([]);
        setError('');
        
        // Pass the value directly to loadCourses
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
        setGroups([]);
        setError('');
        
        // Pass the value directly to loadUnits
        if (value) {
            loadUnits(value);
        }
    };

    const handleUnitChange = (e) => {
        const value = e.target.value;
        console.log('📌 Unit selected:', value);
        setSelectedUnit(value);
        setGroups([]);
        setError('');
        
        // Pass the value directly to loadGroups
        if (value) {
            loadGroups(value);
        }
    };

    // ============================================
    // RENDER
    // ============================================
    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem', paddingTop: '100px', minHeight: '100vh' }}>
            <h1 style={{ color: '#2d1b69' }}>🔍 Find Groups</h1>
            <p style={{ color: '#6b4fa0', marginBottom: '2rem' }}>
                Select a school, course, and unit to find study groups.
            </p>

            {/* Error Message */}
            {error && (
                <div style={{
                    background: '#fff3cd',
                    color: '#856404',
                    padding: '1rem',
                    borderRadius: '10px',
                    marginBottom: '1rem',
                    border: '1px solid #ffc107'
                }}>
                    ⚠️ {error}
                </div>
            )}

            {/* Filter Section */}
            <div style={{ background: 'white', padding: '2rem', borderRadius: '15px', margin: '1rem 0 2rem 0', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#2d1b69', marginBottom: '1.5rem' }}>Filter by Unit</h3>

                {/* School Dropdown */}
                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: '#333' }}>
                        🏫 School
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
                    <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: '#333' }}>
                        📚 Course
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
                <div>
                    <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: '#333' }}>
                        📖 Unit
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
            </div>

            {/* Groups List */}
            <div>
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                        <p style={{ color: '#6b4fa0' }}>⏳ Loading groups...</p>
                    </div>
                ) : groups.length > 0 ? (
                    groups.map(group => (
                        <div
                            key={group.id}
                            style={{
                                background: 'white',
                                padding: '1.5rem',
                                borderRadius: '15px',
                                marginBottom: '1rem',
                                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                flexWrap: 'wrap'
                            }}
                        >
                            <div>
                                <h3 style={{ color: '#2d1b69', marginBottom: '0.3rem' }}>{group.name}</h3>
                                <p style={{ color: '#6b4fa0', fontSize: '0.9rem' }}>
                                    👤 Created by: {group.created_by_name || 'Unknown'}
                                </p>
                                <p style={{ color: '#333' }}>
                                    👥 {group.member_count || 0} / 6 members
                                </p>
                            </div>
                            <div>
                                {group.member_count >= 6 ? (
                                    <span style={{
                                        background: '#d32f2f',
                                        color: 'white',
                                        padding: '0.5rem 1.5rem',
                                        borderRadius: '8px',
                                        display: 'inline-block'
                                    }}>
                                        🔒 Full
                                    </span>
                                ) : (
                                    <button
                                        onClick={() => joinGroup(group.id)}
                                        style={{
                                            background: '#c9a84c',
                                            color: '#2d1b69',
                                            padding: '0.5rem 1.5rem',
                                            border: 'none',
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                            fontWeight: 'bold',
                                            fontSize: '1rem',
                                            transition: 'all 0.3s'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.background = '#dbb95c';
                                            e.target.style.transform = 'scale(1.05)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.background = '#c9a84c';
                                            e.target.style.transform = 'scale(1)';
                                        }}
                                    >
                                        Join Group
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                ) : selectedUnit ? (
                    <div style={{
                        background: 'white',
                        padding: '2rem',
                        borderRadius: '15px',
                        textAlign: 'center',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                    }}>
                        <p style={{ color: '#666', marginBottom: '1rem' }}>
                            No groups found for this unit.
                        </p>
                        <Link
                            to="/create-group"
                            style={{
                                color: '#2d1b69',
                                fontWeight: 'bold',
                                textDecoration: 'none',
                                background: '#c9a84c',
                                padding: '0.5rem 1.5rem',
                                borderRadius: '8px',
                                display: 'inline-block'
                            }}
                        >
                            ➕ Create the first group!
                        </Link>
                    </div>
                ) : (
                    <div style={{
                        background: 'white',
                        padding: '2rem',
                        borderRadius: '15px',
                        textAlign: 'center',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                    }}>
                        <p style={{ color: '#999' }}>
                            {selectedSchool ? 'Select a course to continue.' : 'Select a school to get started.'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Groups;