import { createBrowserRouter, Navigate } from 'react-router-dom';
import { RequireAuth } from './auth/RequireAuth';
import { AppShell } from './components/layout/AppShell';
import { AdminPage } from './pages/AdminPage';
import { CandidateMatchesPage } from './pages/CandidateMatchesPage';
import { DashboardPage } from './pages/DashboardPage';
import { HomeRedirect } from './pages/HomeRedirect';
import { JobDetailPage } from './pages/JobDetailPage';
import { JobsPage } from './pages/JobsPage';
import { LoginPage } from './pages/LoginPage';
import { NewJobPage } from './pages/NewJobPage';

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    path: '/',
    element: (
      <RequireAuth>
        <AppShell />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <HomeRedirect /> },
      {
        path: 'admin',
        element: (
          <RequireAuth roles={['ADMIN']}>
            <AdminPage />
          </RequireAuth>
        )
      },
      {
        path: 'dashboard',
        element: (
          <RequireAuth roles={['EMPLOYER']}>
            <DashboardPage />
          </RequireAuth>
        )
      },
      { path: 'jobs', element: <JobsPage /> },
      {
        path: 'jobs/new',
        element: (
          <RequireAuth roles={['EMPLOYER']}>
            <NewJobPage />
          </RequireAuth>
        )
      },
      { path: 'jobs/:id', element: <JobDetailPage /> },
      {
        path: 'matches',
        element: (
          <RequireAuth roles={['JOB_SEEKER']}>
            <CandidateMatchesPage />
          </RequireAuth>
        )
      }
    ]
  },
  { path: '*', element: <Navigate to="/" replace /> }
]);

