import { createBrowserRouter, Navigate } from "react-router-dom";
import AdminLayout from "../components/layout/AdminLayout";
import LoginPage from "../pages/auth/LoginPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import TrabajosPage from "../pages/trabajos/TrabajosPage";
import TrabajoFormPage from "../pages/trabajos/TrabajoFormPage";
import TrabajoDetallePage from "../pages/trabajos/TrabajoDetallePage";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}

const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/",
    element: (
      <PrivateRoute>
        <AdminLayout />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: "dashboard", element: <DashboardPage /> },
      { path: "trabajos", element: <TrabajosPage /> },
      { path: "trabajos/nuevo", element: <TrabajoFormPage /> },
      { path: "trabajos/:id", element: <TrabajoDetallePage /> },
      { path: "trabajos/:id/editar", element: <TrabajoFormPage /> },
    ],
  },
]);

export default router;