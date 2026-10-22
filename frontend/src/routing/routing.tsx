import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";

import ForgotPasswordPage from "@/pages/forgot-password";
import LoginPage from "@/pages/login";
import SignupPage from "@/pages/signup";
import VenuesPage from "@/pages/venues";
import ResetPasswordPage from "@/pages/reset-password";
import VenueDetailPage from "@/pages/venue-detail";
import VerifyEmailPage from "@/pages/verify-email";

import VendorHomePage from "@/pages/vendor/home";
import VendorVenuesPage from "@/pages/vendor/venues";
import VendorDashboardLayout from "@/layouts/vendor/dashboard-layout";

import UserHomePage from "@/pages/user/home";
import UserBookingPage from "@/pages/user/booking";
import UserDashboardLayout from "@/layouts/user/dashboard-layout";

import AdminHomePage from "@/pages/admin/home";
import AdminUsersPage from "@/pages/admin/users";
import AdminVenuesPage from "@/pages/admin/venues";
import AdminBookingPage from "@/pages/admin/booking";
import AdminDashboardLayout from "@/layouts/admin/dashboard-layout";

import ProtectedRoute from "@/protected-routes/protected-routes";
import LoaderComp from "@/components/loader";

const HomePage = lazy(() => import("@/pages/home"));
const NotFoundPage = lazy(() => import("@/pages/not-found"));
const AccessDeniedPage = lazy(() => import("@/pages/access-denied"));

export default function AppRouting() {
  return (
    <Suspense fallback={<LoaderComp />}>
      <Routes>
        {/* ================= PUBLIC ROUTES ================= */}

        <Route index element={<HomePage />} />

        <Route path="/login" element={<LoginPage />} />

        <Route path="/signup" element={<SignupPage />} />

        <Route path="/venues" element={<VenuesPage />} />

        <Route path="/venues/:venueId" element={<VenueDetailPage />} />

        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        <Route path="/reset-password/:token" element={<ResetPasswordPage />} />

        <Route path="/verify-email/:token" element={<VerifyEmailPage />} />

        <Route path="/access-denied" element={<AccessDeniedPage />} />
        
        {/* USER */}

        <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
          <Route path="/user/dashboard" element={<UserDashboardLayout />}>
            <Route index element={<UserHomePage />} />
            <Route path="booking" element={<UserBookingPage />} />
          </Route>
        </Route>

        {/* VENDOR */}

        <Route element={<ProtectedRoute allowedRoles={["vendor"]} />}>
          <Route path="/vendor/dashboard" element={<VendorDashboardLayout />}>
            <Route index element={<VendorHomePage />} />
            <Route path="venues" element={<VendorVenuesPage />} />
          </Route>
        </Route>

        {/* ADMIN */}

        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route path="/admin/dashboard" element={<AdminDashboardLayout />}>
            <Route index element={<AdminHomePage />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="venues" element={<AdminVenuesPage />} />
            <Route path="bookings" element={<AdminBookingPage />} />
          </Route>
        </Route>

        {/* ================= 404 ================= */}

        <Route path="/access-denied" element={<AccessDeniedPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
