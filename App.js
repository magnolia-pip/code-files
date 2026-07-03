import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Groups from './components/Groups';
import MyGroups from './components/MyGroups';
import Resources from './components/Resources';
import CreateGroup from './components/CreateGroup';
import './styles/style.css';

function App() {
    return (
        <Router>
            <div>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/groups" element={<Groups />} />
                    <Route path="/my-groups" element={<MyGroups />} />
                    <Route path="/resources" element={<Resources />} />
                    <Route path="/create-group" element={<CreateGroup />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;