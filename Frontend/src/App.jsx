import { Route, Routes } from 'react-router-dom';
import AdminPage from './pages/AdminPage';
import JobDetailsPage from './pages/JobDetailsPage';
import './App.css'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route path="/" element={<JobDetailsPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </div>
  );
}
