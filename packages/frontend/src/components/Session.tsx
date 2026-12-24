import { createContext, useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
export type Role = "admin" | "coach" | "member";
export type Profile = {
  role: Role;
  owner: boolean;
  preview?: boolean;
  userId: string;
  email: string;
};
export const Session = createContext<Profile | null>(null);
export const useProfile = () => useContext(Session)!;
export function AdminOnly() {
  return useProfile().role === "admin" ? (
    <Outlet />
  ) : (
    <Navigate to="/" replace />
  );
}
