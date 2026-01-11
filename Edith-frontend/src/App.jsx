import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import Analysis from './pages/Analysis';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import './styles/index.css';
import './styles/animations.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="upload" element={<Upload />} />
          <Route path="analysis/:id" element={<Analysis />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
          {/* Placeholders for other routes */}
          <Route path="patients" element={<h2 style={{ color: 'black' }}>Patients Directory (Coming Soon)</h2>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
