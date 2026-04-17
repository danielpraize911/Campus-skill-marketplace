import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { userAPI } from "../utils/api";

const MenuIcon = () => (
  <svg
    className="w-6 h-6 text-slate-700"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 6h16M4 12h16M4 18h16"
    />
  </svg>
);

const BellIcon = () => (
  <svg
    className="w-6 h-6 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
    />
  </svg>
);

const BackIcon = () => (
  <svg
    className="w-6 h-6 text-slate-700"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg
    className="w-5 h-5 text-green-600"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path
      fillRule="evenodd"
      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
      clipRule="evenodd"
    />
  </svg>
);

function AdminUserDetails() {
  const { userId } = useParams();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showActionModal, setShowActionModal] = useState(false);
  const [selectedAction, setSelectedAction] = useState(null);
  const [actionReason, setActionReason] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [user, setUser] = useState(null);
  const [activityHistory, setActivityHistory] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // Fetch user details on mount
  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        if (userId) {
          const response = await userAPI.getById(userId);
          const userData = response?.data || response;

          setUser({
            id: userId,
            name: `${userData.firstName} ${userData.lastName}`,
            email: userData.email,
            phone: userData.phone || "Not provided",
            avatar: userData.firstName?.charAt(0) || "U",
            status: userData.isActive ? "ACTIVE" : "INACTIVE",
            role: userData.role?.toUpperCase() || "STUDENT",
            joinDate: new Date(userData.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            }),
            verification: userData.verified ? "Verified" : "Not verified",
            ipAddress: "Latest login location",
            totalSpend: `₦${(userData.totalSpend || 0).toLocaleString()}`,
            refunds: `₦${(userData.refunds || 0).toLocaleString()}`,
            rating: userData.rating || 0,
            reviews: userData.reviews?.length || 0,
          });

          // Generate activity from user data
          setActivityHistory([
            {
              id: 1,
              title: `Account created`,
              time: new Date(userData.createdAt).toLocaleDateString(),
              type: "account",
            },
            {
              id: 2,
              title: `Profile ${userData.verified ? "verified" : "pending verification"}`,
              time: "Recently",
              type: "verification",
            },
            ...(userData.lastLogin
              ? [
                  {
                    id: 3,
                    title: `Recent login activity`,
                    time: new Date(userData.lastLogin).toLocaleDateString(),
                    type: "login",
                  },
                ]
              : []),
          ]);

          setNotifications([
            {
              id: 1,
              message: `${userData.firstName} ${userData.lastName} account details`,
              time: "Just now",
              unread: true,
            },
            {
              id: 2,
              message: `Account status: ${userData.isActive ? "Active" : "Inactive"}`,
              time: "1 hour ago",
              unread: true,
            },
            {
              id: 3,
              message: "User data updated",
              time: "Recently",
              unread: false,
            },
          ]);
        }
      } catch (error) {
        console.error("Error fetching user details:", error);
      }
    };

    fetchUserDetails();
  }, [userId]);

  const handleAction = (action) => {
    setSelectedAction(action);
    setActionReason("");
    setShowActionModal(true);
  };

  const confirmAction = async () => {
    if (!actionReason.trim()) {
      alert("Please provide a reason for this action.");
      return;
    }

    setIsLoading(true);

    try {
      // TODO: Connect to backend API
      // const response = await fetch(`/api/admin/users/${userId}/${selectedAction}`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ reason: actionReason })
      // });

      // For now, show success message
      const actionText =
        selectedAction === "suspend"
          ? "suspended"
          : selectedAction === "ban"
            ? "banned"
            : "warned";
      alert(`User ${actionText} successfully!\nReason: ${actionReason}`);
      setShowActionModal(false);
      setActionReason("");
    } catch (error) {
      alert("Error performing action. Please try again.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col mb-16 sm:mb-0">
      {/* Header */}
      <div className="bg-white px-5 py-3.5 flex items-center justify-between border-b border-slate-100 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button
            className="sm:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <MenuIcon />
          </button>
          <Link to="/admin-users" className="hidden sm:block">
            <BackIcon />
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
        </div>
        <div className="flex items-center gap-5 relative">
          <button
            className="relative hidden sm:block"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <BellIcon />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div
              className="absolute top-12 right-16 bg-white border border-slate-200 rounded-lg shadow-lg w-80 z-50"
              onClick={() => setShowNotifications(false)}
            >
              <div className="p-4 border-b border-slate-200">
                <h3 className="text-sm font-bold text-slate-900">
                  Notifications
                </h3>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map((notif) => (
                    <button
                      key={notif.id}
                      className={`w-full text-left px-4 py-3 border-b border-slate-100 hover:bg-slate-50 transition-colors last:border-0 ${notif.unread ? "bg-blue-50" : ""}`}
                    >
                      <div className="flex items-start gap-2">
                        {notif.unread && (
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5 shrink-0"></div>
                        )}
                        <div className="flex-1">
                          <p className="text-sm text-slate-900">
                            {notif.message}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            {notif.time}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="px-4 py-6 text-center text-slate-500 text-sm">
                    No notifications
                  </div>
                )}
              </div>
              <div className="px-4 py-3 border-t border-slate-200 bg-slate-50">
                <button className="text-xs text-blue-600 font-medium hover:text-blue-700 w-full">
                  View All Notifications
                </button>
              </div>
            </div>
          )}

          <button
            className="relative"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <div className="w-10 h-10 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-600 font-bold hover:bg-slate-300 transition-colors">
              A
            </div>
          </button>

          {/* Profile Menu Dropdown */}
          {showProfileMenu && (
            <div
              className="absolute top-12 right-0 bg-white border border-slate-200 rounded-lg shadow-lg w-48 z-50"
              onClick={() => setShowProfileMenu(false)}
            >
              <div className="px-4 py-3 border-b border-slate-200">
                <p className="text-sm font-bold text-slate-900">
                  Admin Dashboard
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  admin@platform.com
                </p>
              </div>
              <div className="py-2">
                <Link
                  to="/admin-settings"
                  className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  Settings
                </Link>
                <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 transition-colors">
                  Edit Profile
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 transition-colors">
                  Change Password
                </button>
              </div>
              <div className="px-4 py-3 border-t border-slate-200">
                <button className="w-full text-left px-0 py-2 text-sm text-red-600 hover:text-red-700 font-medium">
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-6 space-y-6">
        {/* User Profile Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
            <div className="w-24 h-24 rounded-full bg-slate-300 flex items-center justify-center text-slate-600 font-bold text-3xl shrink-0">
              {user.avatar}
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
              <p className="text-slate-600 mt-1">ID: #{user.id}</p>
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start mt-3">
                <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                  {user.status}
                </span>
                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">
                  {user.role}
                </span>
              </div>
            </div>
          </div>

          {/* User Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-200">
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-900">{user.rating}</p>
              <p className="text-xs text-slate-600 mt-1">Rating</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-900">
                {user.reviews}
              </p>
              <p className="text-xs text-slate-600 mt-1">Reviews</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-900">
                {user.totalSpend}
              </p>
              <p className="text-xs text-slate-600 mt-1">Total Spend</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-900">
                {user.refunds}
              </p>
              <p className="text-xs text-slate-600 mt-1">Refunds</p>
            </div>
          </div>
        </div>

        {/* Registration Details */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <CheckCircleIcon />
            Registration Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-semibold text-slate-700">
                Email Address
              </p>
              <p className="text-slate-900 mt-1">{user.email}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">
                Phone Number
              </p>
              <p className="text-slate-900 mt-1">{user.phone}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">
                Member Since
              </p>
              <p className="text-slate-900 mt-1">{user.joinDate}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">
                Verification
              </p>
              <p className="text-green-600 mt-1 font-medium">
                ✓ {user.verification}
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-sm font-semibold text-slate-700">IP Address</p>
              <p className="text-slate-900 mt-1">{user.ipAddress}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => handleAction("suspend")}
              className="bg-yellow-500 text-white py-2.5 rounded-lg font-bold hover:bg-yellow-600 transition-colors"
            >
              ⚠ Suspend
            </button>
            <button
              onClick={() => handleAction("ban")}
              className="bg-red-600 text-white py-2.5 rounded-lg font-bold hover:bg-red-700 transition-colors"
            >
              🚫 Ban User
            </button>
            <button
              onClick={() => handleAction("warn")}
              className="bg-blue-100 text-blue-600 py-2.5 rounded-lg font-bold hover:bg-blue-200 transition-colors"
            >
              ⚠ Warn
            </button>
          </div>
        </div>

        {/* Activity History */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">
              Activity History
            </h3>
            <button className="text-blue-600 text-sm font-medium hover:text-blue-700">
              View All
            </button>
          </div>

          <div className="space-y-4">
            {activityHistory.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-4 pb-4 border-b border-slate-100 last:border-0"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    activity.type === "purchase"
                      ? "bg-blue-100"
                      : activity.type === "login"
                        ? "bg-green-100"
                        : "bg-red-100"
                  }`}
                >
                  <span
                    className={`font-bold ${
                      activity.type === "purchase"
                        ? "text-blue-600"
                        : activity.type === "login"
                          ? "text-green-600"
                          : "text-red-600"
                    }`}
                  >
                    {activity.type === "purchase"
                      ? "🛒"
                      : activity.type === "login"
                        ? "👤"
                        : "❌"}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-slate-900">{activity.title}</p>
                  <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                </div>
                {activity.price && (
                  <span className="font-bold text-blue-600 shrink-0">
                    {activity.price}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Back Button */}
        <Link
          to="/admin-users"
          className="block w-full bg-slate-100 text-slate-700 py-3 rounded-lg font-bold hover:bg-slate-200 transition-colors text-center"
        >
          Back to Users
        </Link>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-white p-6 space-y-4">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-slate-600 mb-4"
            >
              ✕
            </button>
            <Link
              to="/admin-dashboard"
              className="block text-slate-700 hover:text-blue-600 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Dashboard
            </Link>
            <Link
              to="/admin-users"
              className="block text-slate-700 hover:text-blue-600 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Users
            </Link>
            <Link
              to="/admin-reports"
              className="block text-slate-700 hover:text-blue-600 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Reports
            </Link>
            <Link
              to="/admin-settings"
              className="block text-slate-700 hover:text-blue-600 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Settings
            </Link>
          </div>
        </div>
      )}

      {/* Action Confirmation Modal */}
      {showActionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              Confirm{" "}
              {selectedAction === "suspend"
                ? "Suspension"
                : selectedAction === "ban"
                  ? "Ban"
                  : "Warning"}
            </h2>
            <p className="text-slate-600 mb-4">
              {selectedAction === "suspend"
                ? `Are you sure you want to suspend ${user.name}? They will not be able to access the platform.`
                : selectedAction === "ban"
                  ? `Are you sure you want to ban ${user.name}? This action is permanent and they will be permanently removed from the platform.`
                  : `Are you about to warn ${user.name}. They will receive a notification about this warning.`}
            </p>

            <div className="mb-4">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Reason
              </label>
              <textarea
                value={actionReason}
                onChange={(e) => setActionReason(e.target.value)}
                placeholder="Enter the reason for this action..."
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 resize-none"
                rows="3"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowActionModal(false)}
                className="flex-1 bg-slate-100 text-slate-700 py-2.5 rounded-lg font-medium hover:bg-slate-200 transition-colors"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                onClick={confirmAction}
                disabled={isLoading}
                className={`flex-1 text-white py-2.5 rounded-lg font-medium transition-colors ${
                  selectedAction === "suspend"
                    ? "bg-yellow-500 hover:bg-yellow-600 disabled:bg-yellow-400"
                    : selectedAction === "ban"
                      ? "bg-red-600 hover:bg-red-700 disabled:bg-red-500"
                      : "bg-blue-600 hover:bg-blue-700 disabled:bg-blue-500"
                }`}
              >
                {isLoading
                  ? "Processing..."
                  : selectedAction === "suspend"
                    ? "Suspend"
                    : selectedAction === "ban"
                      ? "Ban User"
                      : "Warn"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminUserDetails;
