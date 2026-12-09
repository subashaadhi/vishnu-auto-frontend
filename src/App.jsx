import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { theme } from './theme';
import Dashboard from './Pages/Dashboard/Dashboard'
import Inventory from './Pages/Inventory/Inventory'
import Billing from './Pages/Billing/Billing'
import SalesHistory from './Pages/SalesHistory/SalesHistory'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
       <Router>
        <Routes>
          {/* Yaarachum verum '/' la vantha udane '/dashboard' ku redirect panniduvom */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/pos" element={<Billing />} />
          <Route path="/sales-history" element={<SalesHistory />} />
        </Routes>
      </Router>

    </ThemeProvider>
  );
}

export default App;