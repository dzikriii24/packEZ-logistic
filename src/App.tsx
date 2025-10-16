import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { ToastProvider } from '@/components/ui/toast';
import { useAuthStore } from '@/stores/authStore';

// Pages
import { LoginPage } from '@/pages/auth/LoginPage';
import { Layout } from '@/components/shared/Layout';

// Admin Pages
import { AdminDashboard } from '@/pages/admin/AdminDashboard';
import { KarungManagement } from '@/pages/admin/KarungManagement';
import { PaketManagement } from '@/pages/admin/PaketManagement';
import { MonitoringPage } from '@/pages/admin/MonitoringPage';
import { UsersManagement } from '@/pages/admin/UsersManagement';
import { RegionsManagement } from '@/pages/admin/RegionsManagement';

// Kurir Pages
import { KurirDashboard } from '@/pages/kurir/KurirDashboard';
import { KarungDetailPage } from '@/pages/kurir/KarungDetailPage';

// Styles
import 'react-toastify/dist/ReactToastify.css';
import './index.css';

function App() {
  const { isAuthenticated, user } = useAuthStore();

  return (
    <ToastProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            {/* Public Routes */}
            <Route 
              path="/login" 
              element={
                isAuthenticated ? (
                  <Navigate to={user?.role === 'admin' ? '/admin/dashboard' : '/kurir/dashboard'} replace />
                ) : (
                  <LoginPage />
                )
              } 
            />

            {/* Admin Routes */}
            <Route path="/admin/*" element={
              <Layout>
                <Routes>
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="karung" element={<KarungManagement />} />
                  <Route path="paket" element={<PaketManagement />} />
                  <Route path="monitoring" element={<MonitoringPage />} />
                  <Route path="users" element={<UsersManagement />} />
                  <Route path="regions" element={<RegionsManagement />} />
                  <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
                </Routes>
              </Layout>
            } />

            {/* Kurir Routes */}
            <Route path="/kurir/*" element={
              <Layout>
                <Routes>
                  <Route path="dashboard" element={<KurirDashboard />} />
                  <Route path="karung/:id" element={<KarungDetailPage />} />
                  <Route path="*" element={<Navigate to="/kurir/dashboard" replace />} />
                </Routes>
              </Layout>
            } />

            {/* Default Redirect */}
            <Route 
              path="/" 
              element={
                <Navigate to={isAuthenticated ? 
                  (user?.role === 'admin' ? '/admin/dashboard' : '/kurir/dashboard') : 
                  '/login'
                } replace 
                />
              } 
            />

            {/* 404 */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </div>
      </Router>
    </ToastProvider>
  );
}

export default App;