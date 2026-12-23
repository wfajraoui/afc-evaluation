import { Routes, Route } from 'react-router-dom';
import { Layout } from 'antd';
import Navbar from '@/components/Navbar';
import HomePage from '@/pages/HomePage';
import EvaluationPage from '@/pages/EvaluationPage';
import GradePage from '@/pages/admin/GradePage';
import CompetitorPage from '@/pages/admin/CompetitorPage';
import WeightCategoryPage from '@/pages/admin/WeightCategoryPage';
import AuthPage from '@/pages/AuthPage';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useLocation } from 'react-router-dom';

const { Content } = Layout;

function App() {
  const location = useLocation();
  const isAuthPage = location.pathname.startsWith('/auth');

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {!isAuthPage && <Navbar />}
      <Content>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/evaluation/:fighterId" element={<EvaluationPage />} />
            <Route path="/admin/grades" element={<GradePage />} />
            <Route path="/admin/competitors" element={<CompetitorPage />} />
            <Route path="/admin/weight-categories" element={<WeightCategoryPage />} />
          </Route>
        </Routes>
      </Content>
    </Layout>
  );
}

export default App;
