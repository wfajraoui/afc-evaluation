import { lazy, Suspense } from 'react';
import { Spin } from 'antd';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from 'antd';
const TeamPage = lazy(() => import('./pages/admin/TeamPage'));
import { AdminOnly } from './components/Session';
const HomePage = lazy(() => import('@/pages/HomePage'));
const EvaluationPage = lazy(() => import('@/pages/EvaluationPage'));
const Catalog = lazy(() => import('./pages/admin/Catalog'));

import AuthPage from '@/pages/AuthPage';
const ProtectedRoute = lazy(() => import('@/components/ProtectedRoute'));

const { Content } = Layout;

function App() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Content>
        <Suspense fallback={<Spin fullscreen />}>
          <Routes>
            <Route path="/auth" element={<AuthPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/evaluation/:fighterId" element={<EvaluationPage />} />
              <Route element={<AdminOnly />}>
                <Route path="/admin/team" element={<TeamPage />} />
                <Route path="/admin/grades" element={<Catalog key="grades" kind="grades" />} />
                <Route
                  path="/admin/competitors"
                  element={<Catalog key="competitors" kind="competitors" />}
                />
                <Route
                  path="/admin/weight-categories"
                  element={<Catalog key="weight-categories" kind="weight-categories" />}
                />
              </Route>
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Content>
    </Layout>
  );
}

export default App;
