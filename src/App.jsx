/**
 * App.jsx — Root component with routing and layout.
 * All pages are wrapped in MainLayout for consistent sidebar + header.
 */
import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import DashboardPage from './features/dashboard/DashboardPage';
import LearnPage from './features/learn/LearnPage';
import PracticePage from './features/practice/PracticePage';
import TestsPage from './features/tests/TestsPage';
import LiveClassesPage from './features/live/LiveClassesPage';
import DoubtsPage from './features/doubts/DoubtsPage';
import AssistantPage from './features/assistant/AssistantPage';
import PlannerPage from './features/planner/PlannerPage';
import ProgressPage from './features/progress/ProgressPage';
import ProfilePage from './features/profile/ProfilePage';

export default function App() {
  return (
    <MainLayout>
      <Routes>
        {/* Dashboard */}
        <Route path="/" element={<DashboardPage />} />

        {/* Core Features */}
        <Route path="/learn" element={<LearnPage />} />
        <Route path="/practice" element={<PracticePage />} />
        <Route path="/tests" element={<TestsPage />} />
        <Route path="/live" element={<LiveClassesPage />} />
        <Route path="/doubts" element={<DoubtsPage />} />
        <Route path="/assistant" element={<AssistantPage />} />
        <Route path="/planner" element={<PlannerPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/profile" element={<ProfilePage />} />

        {/* 404 Fallback */}
        <Route
          path="*"
          element={
            <div className="text-center py-20">
              <h2 className="text-xl font-bold text-[var(--text-primary)]">Page Not Found</h2>
              <p className="text-sm text-[var(--text-secondary)] mt-2">The page you're looking for doesn't exist.</p>
            </div>
          }
        />
      </Routes>
    </MainLayout>
  );
}
