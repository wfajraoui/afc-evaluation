import { Routes, Route } from "react-router-dom";
import { Layout } from "antd";
import TeamPage from "./pages/admin/TeamPage";
import { AdminOnly } from "./components/Session";
import HomePage from "@/pages/HomePage";
import EvaluationPage from "@/pages/EvaluationPage";
import GradePage from "@/pages/admin/GradePage";
import CompetitorPage from "@/pages/admin/CompetitorPage";
import WeightCategoryPage from "@/pages/admin/WeightCategoryPage";
import AuthPage from "@/pages/AuthPage";
import ProtectedRoute from "@/components/ProtectedRoute";

const { Content } = Layout;

function App() {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Content>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/evaluation/:fighterId" element={<EvaluationPage />} />
            <Route element={<AdminOnly />}>
              <Route path="/admin/team" element={<TeamPage />} />
              <Route path="/admin/grades" element={<GradePage />} />
              <Route path="/admin/competitors" element={<CompetitorPage />} />
              <Route
                path="/admin/weight-categories"
                element={<WeightCategoryPage />}
              />
            </Route>
          </Route>
        </Routes>
      </Content>
    </Layout>
  );
}

export default App;
