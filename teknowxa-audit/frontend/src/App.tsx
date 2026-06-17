import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Toast from './components/Toast';
import { useToast } from './contexts/ToastContext';
import Dashboard from './pages/DashboardPage';           // ✅ DashboardPage.tsx
import AuditLogs from './pages/AuditLogsPage';          // ✅ AuditLogsPage.tsx
import Findings from './pages/FindingsPage';            // ✅ FindingsPage.tsx
import ApiMonitor from './pages/ApiMonitorPage';        // ✅ ApiMonitorPage.tsx
import MedicalAudit from './pages/MedicalAudit';        // ✅ MedicalAudit.tsx
import Users from './pages/UsersPage';                  // ✅ UsersPage.tsx
import Login from './pages/LoginPage';                  // ✅ LoginPage.tsx
import Unauthorized from './pages/Unauthorized';        // ✅ Unauthorized.tsx
import Profile from './pages/ProfilePage';              // ✅ ProfilePage.tsx
import Settings from './pages/SettingsPage';            // ✅ SettingsPage.tsx
import SecurityDashboard from './pages/SecurityDashboard'; // ✅ SecurityDashboard.tsx
import Reports from './pages/ReportsPage';              // ✅ ReportsPage.tsx
import RulesEngine from './pages/RulesEngine';          // ✅ RulesEngine.tsx
import AIControlCenter from './pages/AIControlCenter';  // ✅ AIControlCenter.tsx
import Revenue from './pages/Revenue';                  // ✅ Revenue.tsx
import Subscriptions from './pages/Subscriptions';      // ✅ Subscriptions.tsx
import SupportCenter from './pages/SupportCenter';      // ✅ SupportCenter.tsx
import SystemMonitoring from './pages/SystemMonitoring'; // ✅ SystemMonitoring.tsx
import Roles from './pages/RolesPage';                  // ✅ RolesPage.tsx
import SecurityEvents from './pages/SecurityEventsPage'; // ✅ SecurityEventsPage.tsx
import MedicalReports from './pages/MedicalReportsPage'; // ✅ MedicalReportsPage.tsx
import ForgotPassword from './pages/ForgotPasswordPage'; // ✅ ForgotPasswordPage.tsx
import Register from './pages/RegisterPage';            // ✅ RegisterPage.tsx
import Companies from './pages/CompaniesPage';

function AppContent() {
  const { toasts, removeToast } = useToast();

  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="companies" element={<Companies />} />
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="audit-logs" element={<AuditLogs />} />
          <Route path="findings" element={<Findings />} />
          <Route path="api-monitor" element={<ApiMonitor />} />
          <Route path="medical-audit" element={<MedicalAudit />} />
          <Route path="medical-reports" element={<MedicalReports />} />
          <Route path="users" element={<Users />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="security" element={<SecurityDashboard />} />
          <Route path="security-events" element={<SecurityEvents />} />
          <Route path="reports" element={<Reports />} />
          <Route path="rules" element={<RulesEngine />} />
          <Route path="ai-control" element={<AIControlCenter />} />
          <Route path="companies" element={<Companies />} />
          <Route path="revenue" element={<Revenue />} />
          <Route path="subscriptions" element={<Subscriptions />} />
          <Route path="support" element={<SupportCenter />} />
          <Route path="system-monitoring" element={<SystemMonitoring />} />
          <Route path="roles" element={<Roles />} />
        </Route>
      </Routes>
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;