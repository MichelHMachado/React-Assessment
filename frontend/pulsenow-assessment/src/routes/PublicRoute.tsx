import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import type { JSX } from "react";

export default function PublicRoute({ children }: { children: JSX.Element }) {
  const { token, loading } = useAuth();

  if (loading) return null;

  if (token) return <Navigate to="/products" replace />;

  return children;
}
