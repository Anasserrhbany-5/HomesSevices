import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import HomePage from './pages/HomePage';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ClientDashboard from './pages/client/ClientDashboard';
import RequestService from './pages/client/RequestService';
import MyRequests from './pages/client/MyRequests';
import Chat from './pages/client/Chat';
import RateWorker from './pages/client/RateWorker';
import Support from './pages/client/Support';
import WorkerDashboard from './pages/worker/WorkerDashboard';
import AvailableJobs from './pages/worker/AvailableJobs';
import MyJobs from './pages/worker/MyJobs';
import WorkerChat from './pages/worker/WorkerChat';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageServices from './pages/admin/ManageServices';
import ManageJobs from './pages/admin/ManageJobs';
import Analytics from './pages/admin/Analytics';
import AdminSupport from './pages/admin/AdminSupport';
import UserProfile from './pages/UserProfile';
import UserSettings from './pages/UserSettings';
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={`/${user.role}/dashboard`} />;
  }
  return children;
};
const HomeRoute = () => {
  const { loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  return <HomePage />;
};
function App() {
  return (
    <AuthProvider>
      <Router basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<HomeRoute />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/client/dashboard" element={<ProtectedRoute allowedRoles={['client']}><ClientDashboard /></ProtectedRoute>} />
          <Route path="/client/request-service" element={<ProtectedRoute allowedRoles={['client']}><RequestService /></ProtectedRoute>} />
          <Route path="/client/my-requests" element={<ProtectedRoute allowedRoles={['client']}><MyRequests /></ProtectedRoute>} />
          <Route path="/client/chat" element={<ProtectedRoute allowedRoles={['client']}><Chat /></ProtectedRoute>} />
          <Route path="/client/support" element={<ProtectedRoute allowedRoles={['client']}><Support /></ProtectedRoute>} />
          <Route path="/client/rate-worker/:workerId" element={<ProtectedRoute allowedRoles={['client']}><RateWorker /></ProtectedRoute>} />
          <Route path="/worker/dashboard" element={<ProtectedRoute allowedRoles={['worker']}><WorkerDashboard /></ProtectedRoute>} />
          <Route path="/worker/available-jobs" element={<ProtectedRoute allowedRoles={['worker']}><AvailableJobs /></ProtectedRoute>} />
          <Route path="/worker/my-jobs" element={<ProtectedRoute allowedRoles={['worker']}><MyJobs /></ProtectedRoute>} />
          <Route path="/worker/chat" element={<ProtectedRoute allowedRoles={['worker']}><WorkerChat /></ProtectedRoute>} />
          <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><ManageUsers /></ProtectedRoute>} />
          <Route path="/admin/services" element={<ProtectedRoute allowedRoles={['admin']}><ManageServices /></ProtectedRoute>} />
          <Route path="/admin/jobs" element={<ProtectedRoute allowedRoles={['admin']}><ManageJobs /></ProtectedRoute>} />
          <Route path="/admin/analytics" element={<ProtectedRoute allowedRoles={['admin']}><Analytics /></ProtectedRoute>} />
          <Route path="/admin/support" element={<ProtectedRoute allowedRoles={['admin']}><AdminSupport /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><UserSettings /></ProtectedRoute>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
export default App;
