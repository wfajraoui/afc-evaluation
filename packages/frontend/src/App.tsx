import { Routes, Route } from 'react-router-dom';
import { Layout } from 'antd';
import Navbar from '@/components/Navbar';
import HomePage from '@/pages/HomePage';
import EvaluationPage from '@/pages/EvaluationPage';
import GradePage from '@/pages/admin/GradePage';
import CompetitorPage from '@/pages/admin/CompetitorPage';
import WeightCategoryPage from '@/pages/admin/WeightCategoryPage';

const { Content } = Layout;

function App() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Navbar />
      <Content>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/evaluation/:fighterId" element={<EvaluationPage />} />
          <Route path="/admin/grades" element={<GradePage />} />
          <Route path="/admin/competitors" element={<CompetitorPage />} />
          <Route path="/admin/weight-categories" element={<WeightCategoryPage />} />
        </Routes>
      </Content>
    </Layout>
  );
}

export default App;