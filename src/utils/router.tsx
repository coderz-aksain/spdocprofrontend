import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Layout } from '../components/layout/Layout';
import { AuthPage } from '../components/auth/AuthPage';
import { Dashboard } from '../components/dashboard/Dashboard';
import { TenderForm } from '../components/documents/TenderForm';
import { CertificateStepper } from '../components/documents/CertificateStepper';
import { LetterForm } from '../components/documents/LetterForm';
import { GenericForm } from '../components/documents/GenericForm';
import AdminRegistrationPage from '../components/auth/AdminRegistrationPage';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/auth" />;
};

export const AppRouter: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Router>
      <Routes>
        <Route
          path="/auth"
          element={isAuthenticated ? <Navigate to="/dashboard" /> : <AuthPage />}
        />

        <Route
          path="/ayush-admin/sevenprocure"
          element={<AdminRegistrationPage />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/tender"
          element={
            <ProtectedRoute>
              <Layout>
                <TenderForm />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* <Route
          path="/invoice"
          element={
            <ProtectedRoute>
              <Layout>
                <GenericForm />
              </Layout>
            </ProtectedRoute>
          }
        /> */}

        <Route
          path="/quotation"
          element={
            <ProtectedRoute>
              <Layout>
                <GenericForm />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/certificates/:type"
          element={
            <ProtectedRoute>
              <Layout>
                <CertificateStepper />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/offer-letter"
          element={
            <ProtectedRoute>
              <Layout>
                <LetterForm />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/joining-letter"
          element={
            <ProtectedRoute>
              <Layout>
                <LetterForm />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route path="/" element={<Navigate to="/dashboard" />} />

        <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/auth"} />} />
      </Routes>
    </Router>
  );
};