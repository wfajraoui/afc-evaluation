import { Navigate, Outlet } from "react-router-dom";
import { Button, Result, Spin } from "antd";
import { useQuery } from "@tanstack/react-query";
import { authApi, getAuthToken } from "@/services/api";
import { Session } from "./Session";
import { RolePreview } from "./RolePreview";
import { previewRole, switchPreview } from "@/services/api";
import Navbar from "./Navbar";

export default function ProtectedRoute() {
  const signedIn = !!getAuthToken();
  const profile = useQuery({
    queryKey: ["session"],
    queryFn: async () => (await authApi.me()).data,
    enabled: signedIn,
    retry: false,
    refetchOnWindowFocus: true,
    refetchInterval: 30000,
  });
  if (!signedIn) return <Navigate to="/auth" replace />;
  if (profile.isLoading) return <Spin fullscreen />;
  if (previewRole && !profile.data?.preview)
    return <Result title="Aperçu indisponible" extra={
      <Button onClick={() => switchPreview()}>Quitter l’aperçu</Button>
    } />;
  if (!profile.data)
    return (
      <Result
        status="warning"
        title="Profil indisponible"
        extra={<Button onClick={() => profile.refetch()}>Réessayer</Button>}
      />
    );
  return (
    <Session.Provider value={profile.data}>
      <Navbar />
      {profile.data.preview && <RolePreview />}
      <Outlet />
    </Session.Provider>
  );
}
