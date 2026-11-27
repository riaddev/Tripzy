import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import DashboardShell from "./components/dashboard/DashboardShell.jsx";
import Home from "./pages/Home.jsx";
import Login from "./components/auth/Login.jsx";
import Signup from "./components/auth/Signup.jsx";
import UserDashboard from "./pages/UserDashboard.jsx";
import MyBookings from "./pages/MyBookings.jsx";
import SavedPlaces from "./pages/SavedPlaces.jsx";
import Profile from "./pages/Profile.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AdminDestinations from "./pages/admin/AdminDestinations.jsx";
import AdminPackages from "./pages/admin/AdminPackages.jsx";
import AdminBookings from "./pages/admin/AdminBookings.jsx";
import AdminTravelers from "./pages/admin/AdminTravelers.jsx";
import AdminVendors from "./pages/admin/AdminVendors.jsx";
import AdminReviews from "./pages/admin/AdminReviews.jsx";
import AdminSettings from "./pages/admin/AdminSettings.jsx";
import AdminProfile from "./pages/admin/AdminProfile.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
      </Route>

      <Route path="/dashboard" element={<DashboardShell role="traveler" />}>
        <Route index element={<UserDashboard />} />
        <Route path="bookings" element={<MyBookings />} />
        <Route path="saved" element={<SavedPlaces />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="/admin" element={<DashboardShell role="admin" />}>
        <Route index element={<AdminDashboard />} />
        <Route path="destinations" element={<AdminDestinations />} />
        <Route path="packages" element={<AdminPackages />} />
        <Route path="bookings" element={<AdminBookings />} />
        <Route path="travelers" element={<AdminTravelers />} />
        <Route path="vendors" element={<AdminVendors />} />
        <Route path="reviews" element={<AdminReviews />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="profile" element={<AdminProfile />} />
      </Route>
    </Routes>
  );
}
