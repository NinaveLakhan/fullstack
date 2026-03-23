import { Outlet } from "react-router-dom";
import AdminLayout from "../components/layout/AdminLayout";

export default function AdminRoutes() {
  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
}
