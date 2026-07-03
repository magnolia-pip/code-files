import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';

function Resources() {
    const [schools, setSchools] = useState([]);
    const [courses, setCourses] = useState([]);
    const [units, setUnits] = useState([]);
    const [resources, setResources] = useState([]);
    const [selectedSchool, setSelectedSchool] = useState('');
    const [selectedCourse, setSelectedCourse] = useState('');
    const [selectedUnit, setSelectedUnit] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        loadSchools();
    }, []);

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
        setResources([]);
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
        setResources([]);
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
    // LOAD RESOURCES - Uses selectedUnit directly
    // ============================================
    const loadResources = async (unitId) => {
        setResources([]);
        setError('');
        
        if (!unitId) {
            console.log('⚠️ No unit ID provided');
            return;
        }
        
        setLoading(true);
        
        try {
            console.log(`🔄 Loading resources for unit ${unitId}...`);
            const data = await api.getResources(unitId);
            console.log('✅ Resources loaded:', data);
            
            if (data.resources && data.resources.length > 0) {
                setResources(data.resources);
            } else {
                setError('No resources found for this unit.');
            }
        } catch (error) {
            console.error('❌ Error loading resources:', error);
            setError('Failed to load resources. Please try again.');
        } finally {
            setLoading(false);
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
        setResources([]);
        setError('');
        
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
        setResources([]);
        setError('');
        
        if (value) {
            loadUnits(value);
        }
    };

    const handleUnitChange = (e) => {
        const value = e.target.value;
        console.log('📌 Unit selected:', value);
        setSelectedUnit(value);
        setResources([]);
        setError('');
        
        if (value) {
            loadResources(value);
        }
    };

    // ============================================
    // RENDER
    // ============================================
    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem', paddingTop: '100px', minHeight: '100vh' }}>
            <h1 style={{ color: '#2d1b69' }}>📚 Study Resources</h1>
            <p style={{ color: '#6b4fa0', marginBottom: '2rem' }}>
                Select a school, course, and unit to view study resources (past papers, notes, and books).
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

            {/* Resources List */}
            <div>
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                        <p style={{ color: '#6b4fa0' }}>⏳ Loading resources...</p>
                    </div>
                ) : resources.length > 0 ? (
                    resources.map(resource => (
                        <div
                            key={resource.id}
                            style={{
                                background: 'white',
                                padding: '1.5rem',
                                borderRadius: '15px',
                                marginBottom: '1rem',
                                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                                transition: 'transform 0.2s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}
                        >
                            <h3 style={{ color: '#2d1b69', marginBottom: '0.3rem' }}>
                                {resource.title}
                            </h3>
                            <p style={{ color: '#6b4fa0', marginBottom: '0.5rem' }}>
                                {resource.description || 'No description available'}
                            </p>
                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                <span style={{
                                    background: resource.resource_type === 'past_paper' ? '#ff6f00' :
                                                resource.resource_type === 'book' ? '#2d1b69' :
                                                resource.resource_type === 'notes' ? '#2e7d32' : '#6b4fa0',
                                    color: 'white',
                                    padding: '0.2rem 0.8rem',
                                    borderRadius: '20px',
                                    fontSize: '0.8rem'
                                }}>
                                    📂 {resource.resource_type.replace('_', ' ').toUpperCase()}
                                </span>
                                <span style={{ color: '#999', fontSize: '0.9rem' }}>
                                    👤 Uploaded by: {resource.uploaded_by_name || 'Unknown'}
                                </span>
                                <span style={{ color: '#999', fontSize: '0.9rem' }}>
                                    📅 {new Date(resource.created_at).toLocaleDateString()}
                                </span>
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
                        <p style={{ color: '#666' }}>No resources found for this unit.</p>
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

export default Resources;