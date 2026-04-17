import { Routes, Route, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Onboarding from "./components/Onboarding";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TestUsers from "./pages/TestUsers";
import ClientDashboard from "./pages/ClientDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import StudentJobs from "./pages/StudentJobs";
import StudentSkills from "./pages/StudentSkills";
import ClientProfile from "./pages/ClientProfile";
import StudentProfile from "./pages/StudentProfile";
import StudentMessages from "./pages/StudentMessages";
import StudentEditProfile from "./pages/StudentEditProfile";
import StudentNotifications from "./pages/StudentNotifications";
import StudentSettings from "./pages/StudentSettings";
import StudentSupport from "./pages/StudentSupport";
import StudentJobDescription from "./pages/StudentJobDescription";
import StudentReview from "./pages/StudentReview";
import StudentPaymentInit from "./pages/StudentPaymentInit";
import StudentPaymentConfirm from "./pages/StudentPaymentConfirm";
import StudentPaymentMethods from "./pages/StudentPaymentMethods";
import StudentAddBank from "./pages/StudentAddBank";
import StudentSecurity from "./pages/StudentSecurity";
import StudentPrivacy from "./pages/StudentPrivacy";
import StudentPaymentHistory from "./pages/StudentPaymentHistory";
import StudentPostJob from "./pages/StudentPostJob";
import StudentPostJobRequest from "./pages/StudentPostJobRequest";
// Client pages
import ClientSearch from "./pages/ClientSearch";
import ClientStudentProfile from "./pages/ClientStudentProfile";
import ClientSendJobRequest from "./pages/ClientSendJobRequest";
import ClientMessages from "./pages/ClientMessages";
import ClientOrders from "./pages/ClientOrders";
import ClientNotifications from "./pages/ClientNotifications";
import ClientSettings from "./pages/ClientSettings";
import ClientPaymentMethods from "./pages/ClientPaymentMethods";
import ClientPaymentHistory from "./pages/ClientPaymentHistory";
import ClientJobDescription from "./pages/ClientJobDescription";
import ClientReview from "./pages/ClientReview";
import ClientSecurity from "./pages/ClientSecurity";
import ClientPrivacy from "./pages/ClientPrivacy";
import ClientRequestUpdate from "./pages/ClientRequestUpdate";
import ClientCancelOrder from "./pages/ClientCancelOrder";
import ClientEditProfile from "./pages/ClientEditProfile";
import ClientPostJobRequest from "./pages/ClientPostJobRequest";
import ClientPaymentInit from "./pages/ClientPaymentInit";
import ClientPaymentConfirm from "./pages/ClientPaymentConfirm";
// Admin pages
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminReports from "./pages/AdminReports";
import AdminSettings from "./pages/AdminSettings";
import AdminUserDetails from "./pages/AdminUserDetails";

function App() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const location = useLocation();

  // Check if user has completed onboarding
  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem("csmOnboardingComplete");
    if (!hasSeenOnboarding) {
      setShowOnboarding(false); // Temporarily disabled - change to true to enable
      localStorage.setItem("csmOnboardingComplete", "true"); // Mark as complete
    }
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem("csmOnboardingComplete", "true");
    setShowOnboarding(false);
  };

  const isDashboardLayout =
    location.pathname.includes("-dashboard") ||
    location.pathname.includes("-profile") ||
    location.pathname.includes("-jobs") ||
    location.pathname.includes("-skills") ||
    location.pathname.includes("-messages") ||
    location.pathname.includes("-notifications") ||
    location.pathname.includes("-settings") ||
    location.pathname.includes("-support") ||
    location.pathname.includes("-job-description") ||
    location.pathname.includes("-review") ||
    location.pathname.includes("-payment") ||
    location.pathname.includes("-add-bank") ||
    location.pathname.includes("-security") ||
    location.pathname.includes("-privacy") ||
    location.pathname.includes("-search") ||
    location.pathname.includes("-orders") ||
    location.pathname.includes("-student-profile") ||
    location.pathname.includes("-send-job-request") ||
    location.pathname.includes("-job-description") ||
    location.pathname.includes("-review") ||
    location.pathname.includes("-security") ||
    location.pathname.includes("-privacy") ||
    location.pathname.includes("-request-update") ||
    location.pathname.includes("-cancel-order") ||
    location.pathname.includes("post-job") ||
    location.pathname.includes("/admin");

  return (
    <div className="min-h-screen bg-gray-50">
      {showOnboarding && <Onboarding onComplete={handleOnboardingComplete} />}
      {!isDashboardLayout && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/test-users" element={<TestUsers />} />
        <Route path="/client-dashboard" element={<ClientDashboard />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/student-jobs" element={<StudentJobs />} />
        <Route path="/student-skills" element={<StudentSkills />} />
        <Route path="/client-profile" element={<ClientProfile />} />
        <Route path="/student-profile" element={<StudentProfile />} />
        <Route path="/student-messages" element={<StudentMessages />} />
        <Route path="/student-edit-profile" element={<StudentEditProfile />} />
        <Route
          path="/student-notifications"
          element={<StudentNotifications />}
        />
        <Route path="/student-settings" element={<StudentSettings />} />
        <Route path="/student-support" element={<StudentSupport />} />
        <Route
          path="/student-job-description"
          element={<StudentJobDescription />}
        />
        <Route path="/student-review" element={<StudentReview />} />
        <Route path="/student-payment-init" element={<StudentPaymentInit />} />
        <Route
          path="/student-payment-confirm"
          element={<StudentPaymentConfirm />}
        />
        <Route
          path="/student-payment-methods"
          element={<StudentPaymentMethods />}
        />
        <Route
          path="/student-payment-history"
          element={<StudentPaymentHistory />}
        />
        <Route path="/student-add-bank" element={<StudentAddBank />} />
        <Route path="/student-security" element={<StudentSecurity />} />
        <Route path="/student-privacy" element={<StudentPrivacy />} />
        <Route path="/student-post-job" element={<StudentPostJob />} />
        <Route
          path="/student-post-job-request"
          element={<StudentPostJobRequest />}
        />
        {/* Client Routes */}
        <Route path="/client-search" element={<ClientSearch />} />
        <Route
          path="/client-student-profile"
          element={<ClientStudentProfile />}
        />
        <Route
          path="/client-send-job-request"
          element={<ClientSendJobRequest />}
        />
        <Route path="/client-messages" element={<ClientMessages />} />
        <Route path="/client-orders" element={<ClientOrders />} />
        <Route path="/client-notifications" element={<ClientNotifications />} />
        <Route path="/client-settings" element={<ClientSettings />} />
        <Route
          path="/client-payment-methods"
          element={<ClientPaymentMethods />}
        />
        <Route
          path="/client-payment-history"
          element={<ClientPaymentHistory />}
        />
        <Route
          path="/client-job-description"
          element={<ClientJobDescription />}
        />
        <Route path="/client-review" element={<ClientReview />} />
        <Route path="/client-security" element={<ClientSecurity />} />
        <Route path="/client-privacy" element={<ClientPrivacy />} />
        <Route
          path="/client-request-update"
          element={<ClientRequestUpdate />}
        />
        <Route path="/client-cancel-order" element={<ClientCancelOrder />} />
        <Route path="/client-edit-profile" element={<ClientEditProfile />} />
        <Route
          path="/client-post-job-request"
          element={<ClientPostJobRequest />}
        />
        <Route path="/client-payment-init" element={<ClientPaymentInit />} />
        <Route
          path="/client-payment-confirm"
          element={<ClientPaymentConfirm />}
        />
        {/* Admin Routes */}
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-users" element={<AdminUsers />} />
        <Route
          path="/admin-user-details/:userId"
          element={<AdminUserDetails />}
        />
        <Route path="/admin-reports" element={<AdminReports />} />
        <Route path="/admin-settings" element={<AdminSettings />} />
      </Routes>
    </div>
  );
}

export default App;
