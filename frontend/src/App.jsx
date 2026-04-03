import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import UploadCvPage from './pages/UploadCvPage';
import JobMatchesPage from './pages/JobMatchesPage';
import ApplicationsPage from './pages/ApplicationsPage';
import CoverLetterPage from './pages/CoverLetterPage';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="upload-cv" element={<UploadCvPage />} />
        <Route path="job-matches" element={<JobMatchesPage />} />
        <Route path="applications" element={<ApplicationsPage />} />
        <Route path="cover-letter" element={<CoverLetterPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
