import { Navigate, Route, Routes } from 'react-router-dom';
import { lazy, Suspense } from 'react';

const LandingPage = lazy(() => import('../pages/LandingPage'));
const DashboardPage = lazy(() => import('../pages/DashboardPage'));
const LessonsMapPage = lazy(() => import('../pages/LessonsMapPage'));
const LessonPage = lazy(() => import('../pages/LessonPage'));
const AchievementsPage = lazy(() => import('../pages/AchievementsPage'));
const ProfilePage = lazy(() => import('../pages/ProfilePage'));
const LeaderboardPage = lazy(() => import('../pages/LeaderboardPage'));

const AppRouter = () => (
  <Suspense fallback={<div className="p-4">กำลังโหลดบทเรียน...</div>}>
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/lessons" element={<LessonsMapPage />} />
      <Route path="/lesson/:id" element={<LessonPage />} />
      <Route path="/achievements" element={<AchievementsPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/leaderboard" element={<LeaderboardPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </Suspense>
);

export default AppRouter;
