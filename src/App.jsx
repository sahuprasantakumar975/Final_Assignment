import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CheckerDashboard from './pages/CheckerDashboard';
import MakerDashboard from './pages/MakerDashboard';
import Reports from './pages/Reports';
import AuditTrail from './pages/AuditTrail';
import WalletAdjustment from './pages/WalletAdjustment';
import UserListReport from './pages/UserListReport';
import OnboardingReports from './pages/OnboardingReports';
import TransactionReports from './pages/TransactionReports';
import CreateUser from './pages/CreateUser';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="checker" element={<CheckerDashboard />} />
        <Route path="create-user" element={<CreateUser />} />
        <Route path="user-list-report" element={<UserListReport />} />
        <Route path="maker" element={<CreateUser />} />
        <Route path="audit" element={<AuditTrail />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
