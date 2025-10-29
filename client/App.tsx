import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { QueueProvider } from "@/contexts/QueueContext";
import { SupabaseBusinessProvider } from "@/contexts/SupabaseBusinessContext";

// Layouts
import CustomerLayout from "@/components/layouts/CustomerLayout";
import StaffLayout from "@/components/layouts/StaffLayout";
import AdminLayout from "@/components/layouts/AdminLayout";
import PublicLayout from "@/components/layouts/PublicLayout";

// Customer Pages
import Home from "@/pages/customer/Home";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import BookQueue from "@/pages/customer/BookQueue";
import MyBookings from "@/pages/customer/MyBookings";
import QueueStatus from "@/pages/customer/QueueStatus";
import CustomerProfile from "@/pages/customer/Profile";

// Staff Pages
import StaffDashboard from "@/pages/staff/Dashboard";
import StaffQueue from "@/pages/staff/QueueManagement";
import StaffCounter from "@/pages/staff/CounterManagement";
import StaffProfile from "@/pages/staff/Profile";

// Admin Pages
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminServices from "@/pages/admin/Services";
import AdminBranches from "@/pages/admin/Branches";
import AdminStaff from "@/pages/admin/Staff";
import AdminBranding from "@/pages/admin/Branding";
import AdminProfile from "@/pages/admin/Profile";

// Kiosk & Display
import Kiosk from "@/pages/kiosk/Kiosk";
import QueueDisplay from "@/pages/display/QueueDisplay";

// 404
import NotFound from "@/pages/NotFound";

// Protected Route Component
function ProtectedRoute({
  children,
  role,
}: {
  children: React.ReactNode;
  role?: string;
}) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role && user?.role !== role) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="kiosk" element={<Kiosk />} />
        <Route path="display" element={<QueueDisplay />} />
      </Route>

      {/* Customer Routes */}
      <Route
        path="/customer"
        element={
          <ProtectedRoute role="customer">
            <CustomerLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/customer/dashboard" replace />} />
        <Route path="dashboard" element={<BookQueue />} />
        <Route path="book" element={<BookQueue />} />
        <Route path="bookings" element={<MyBookings />} />
        <Route path="status" element={<QueueStatus />} />
        <Route path="profile" element={<CustomerProfile />} />
      </Route>

      {/* Staff Routes */}
      <Route
        path="/staff"
        element={
          <ProtectedRoute role="staff">
            <StaffLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/staff/dashboard" replace />} />
        <Route path="dashboard" element={<StaffDashboard />} />
        <Route path="queue" element={<StaffQueue />} />
        <Route path="counter" element={<StaffCounter />} />
        <Route path="profile" element={<StaffProfile />} />
      </Route>

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="services" element={<AdminServices />} />
        <Route path="branches" element={<AdminBranches />} />
        <Route path="staff" element={<AdminStaff />} />
        <Route path="branding" element={<AdminBranding />} />
        <Route path="profile" element={<AdminProfile />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={window.__REACT_ROUTER_BASENAME__ || '/vfs-preview/189/'}>
      <AuthProvider>
        <QueueProvider>
          <SupabaseBusinessProvider>
            <div className="min-h-screen bg-background text-foreground">
              <AppRoutes />
              <Toaster />
            </div>
          </SupabaseBusinessProvider>
        </QueueProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
