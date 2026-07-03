// API Helper Functions
const API_URL = 'http://localhost:3000/api';

// Get token from localStorage
export const getToken = () => localStorage.getItem('token');

// Get headers with auth token
export const getHeaders = () => {
    const token = getToken();
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
};

// API calls
export const api = {
    // Schools
    getSchools: async () => {
        const response = await fetch(`${API_URL}/schools`);
        return response.json();
    },
    
    getCourses: async (schoolId) => {
        const response = await fetch(`${API_URL}/schools/${schoolId}/courses`);
        return response.json();
    },
    
    getUnits: async (courseId) => {
        const response = await fetch(`${API_URL}/courses/${courseId}/units`);
        return response.json();
    },
    
    // Groups
    getGroupsByUnit: async (unitId) => {
        const response = await fetch(`${API_URL}/groups/unit/${unitId}`, {
            headers: getHeaders()
        });
        return response.json();
    },
    
    createGroup: async (unitId, name) => {
        const response = await fetch(`${API_URL}/groups`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ unit_id: unitId, name })
        });
        return response.json();
    },
    
    joinGroup: async (groupId) => {
        const response = await fetch(`${API_URL}/groups/join`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ group_id: groupId })
        });
        return response.json();
    },
    
    getMyGroups: async () => {
        const response = await fetch(`${API_URL}/my-groups`, {
            headers: getHeaders()
        });
        return response.json();
    },
    
    getResources: async (unitId) => {
        const response = await fetch(`${API_URL}/resources/unit/${unitId}`);
        return response.json();
    },
    
    // Auth
    register: async (userData) => {
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        return response.json();
    },
    
    login: async (credentials) => {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
        });
        return response.json();
    },
    
    getCurrentUser: async () => {
        const response = await fetch(`${API_URL}/me`, {
            headers: getHeaders()
        });
        return response.json();
    }
};