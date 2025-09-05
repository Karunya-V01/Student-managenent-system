import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import LoginPage from './pages/Loginpage';
import Dashboard from './pages/dashboard';
import AdminPage from './pages/Adminpage';
import Register from './pages/Register';
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./publicRoute";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PublicRoute><LoginPage /></PublicRoute>} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<PublicRoute><AdminPage /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </Router>
  );
};

export default App;
