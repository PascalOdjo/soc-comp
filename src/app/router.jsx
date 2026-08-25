import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import EntityAppLayout from '@/layouts/EntityAppLayout';
import {
  RequireAuth,
  RequireEntity,
  RequireVerified,
  GuestOnly,
} from '@/features/auth/components/ProtectedRoute';

const HomePage = lazy(() => import('@/pages/public/HomePage'));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage'));
const PendingVerificationPage = lazy(() => import('@/pages/auth/PendingVerificationPage'));

const DashboardPage = lazy(() => import('@/pages/shared/DashboardPage'));
const MessagesPage = lazy(() => import('@/pages/shared/MessagesPage'));
const NotificationsPage = lazy(() => import('@/pages/shared/NotificationsPage'));
const CollaborationPage = lazy(() => import('@/pages/shared/CollaborationPage'));

const SocietyHomePage = lazy(() => import('@/pages/society/SocietyHomePage'));
const ExploreCompaniesPage = lazy(() => import('@/pages/society/ExploreCompaniesPage'));
const ExploreTasksPage = lazy(() => import('@/pages/society/ExploreTasksPage'));
const CompanyProfilePage = lazy(() => import('@/pages/society/CompanyProfilePage'));
const PostEventPage = lazy(() => import('@/pages/society/PostEventPage'));

const CompanyHomePage = lazy(() => import('@/pages/company/CompanyHomePage'));
const ExploreSocietiesPage = lazy(() => import('@/pages/company/ExploreSocietiesPage'));
const ExploreEventsPage = lazy(() => import('@/pages/company/ExploreEventsPage'));
const SocietyProfilePage = lazy(() => import('@/pages/company/SocietyProfilePage'));
const PostTaskPage = lazy(() => import('@/pages/company/PostTaskPage'));

function PageLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-society-700" />
    </div>
  );
}

function LazyPage({ children }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export function AppRouter() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <LazyPage>
            <HomePage />
          </LazyPage>
        }
      />

      <Route
        path="/login"
        element={
          <GuestOnly>
            <LazyPage>
              <LoginPage />
            </LazyPage>
          </GuestOnly>
        }
      />
      <Route
        path="/register"
        element={
          <GuestOnly>
            <LazyPage>
              <RegisterPage />
            </LazyPage>
          </GuestOnly>
        }
      />

      <Route
        path="/pending-verification"
        element={
          <RequireAuth>
            <LazyPage>
              <PendingVerificationPage />
            </LazyPage>
          </RequireAuth>
        }
      />

      <Route element={<RequireAuth />}>
        <Route element={<RequireVerified />}>
          <Route element={<EntityAppLayout />}>
            <Route
              path="/dashboard"
              element={
                <LazyPage>
                  <DashboardPage />
                </LazyPage>
              }
            />
            <Route
              path="/messages"
              element={
                <LazyPage>
                  <MessagesPage />
                </LazyPage>
              }
            />
            <Route
              path="/notifications"
              element={
                <LazyPage>
                  <NotificationsPage />
                </LazyPage>
              }
            />
            <Route
              path="/collaborations/:id"
              element={
                <LazyPage>
                  <CollaborationPage />
                </LazyPage>
              }
            />

            <Route element={<RequireEntity entityType="society" />}>
              <Route
                path="/society/home"
                element={
                  <LazyPage>
                    <SocietyHomePage />
                  </LazyPage>
                }
              />
              <Route
                path="/society/companies"
                element={
                  <LazyPage>
                    <ExploreCompaniesPage />
                  </LazyPage>
                }
              />
              <Route
                path="/society/companies/:id"
                element={
                  <LazyPage>
                    <CompanyProfilePage />
                  </LazyPage>
                }
              />
              <Route
                path="/society/tasks"
                element={
                  <LazyPage>
                    <ExploreTasksPage />
                  </LazyPage>
                }
              />
              <Route
                path="/society/events/new"
                element={
                  <LazyPage>
                    <PostEventPage />
                  </LazyPage>
                }
              />
            </Route>

            <Route element={<RequireEntity entityType="company" />}>
              <Route
                path="/company/home"
                element={
                  <LazyPage>
                    <CompanyHomePage />
                  </LazyPage>
                }
              />
              <Route
                path="/company/societies"
                element={
                  <LazyPage>
                    <ExploreSocietiesPage />
                  </LazyPage>
                }
              />
              <Route
                path="/company/societies/:id"
                element={
                  <LazyPage>
                    <SocietyProfilePage />
                  </LazyPage>
                }
              />
              <Route
                path="/company/events"
                element={
                  <LazyPage>
                    <ExploreEventsPage />
                  </LazyPage>
                }
              />
              <Route
                path="/company/tasks/new"
                element={
                  <LazyPage>
                    <PostTaskPage />
                  </LazyPage>
                }
              />
            </Route>
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
