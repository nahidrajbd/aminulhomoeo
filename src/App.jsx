import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import PatientLookup from './pages/PatientLookup';
import PatientProfile from './pages/PatientProfile';

import { useDailyCron } from './lib/cron';

function App() {
  useDailyCron();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="search" element={<PatientLookup />} />
          <Route path="patient/:id" element={<PatientProfile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
