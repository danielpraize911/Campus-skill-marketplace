import { Link } from "react-router-dom";
import { useState } from "react";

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

const HomeIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
    />
  </svg>
);

const UsersIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zM15 20H9m0-5a3 3 0 016 0"
    />
  </svg>
);

const DocumentsIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    />
  </svg>
);

const SettingsIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

function AdminSettings() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [adminProfile, setAdminProfile] = useState({
    name: "Admin Dashboard",
    email: "admin@platform.com",
  });
  const [editFormData, setEditFormData] = useState(adminProfile);

  const notifications = [
    {
      id: 1,
      message: "New report from Alice Johnson",
      time: "5 min ago",
      unread: true,
    },
    {
      id: 2,
      message: "User David Wilson suspended",
      time: "1 hour ago",
      unread: true,
    },
    {
      id: 3,
      message: "Platform update completed",
      time: "2 hours ago",
      unread: false,
    },
  ];

  const [settings, setSettings] = useState({
    commissionRate: "15",
    minPayment: "10",
    maxPayment: "5000",
    enableNotifications: true,
    enableEmails: true,
    maintenanceMode: false,
  });

  const handleSettingChange = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  const handleEditProfile = () => {
    setEditFormData(adminProfile);
    setShowEditModal(true);
  };

  const handleUpdateProfile = async () => {
    if (!editFormData.name.trim() || !editFormData.email.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    setIsProcessing(true);
    try {
      // TODO: Connect to backend API
      // await fetch(`/api/admin/profile`, {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(editFormData)
      // });

      setAdminProfile(editFormData);
      alert("Profile updated successfully!");
      setShowEditModal(false);
    } catch (error) {
      alert("Error updating profile. Please try again.");
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      // TODO: Connect to backend API for logout
      alert("Logging out...");
      // window.location.href = '/login';
    }
  };

  const handleClearCache = () => {
    if (
      window.confirm(
        "Are you sure you want to clear the cache? This will remove all temporary data.",
      )
    ) {
      setIsProcessing(true);
      try {
        // TODO: Connect to backend API
        // await fetch(`/api/admin/cache/clear`, { method: 'POST' });
        alert("Cache cleared successfully!");
      } catch (error) {
        alert("Error clearing cache. Please try again.");
        console.error(error);
      } finally {
        setIsProcessing(false);
      }
    }
  };

  const handleResetDatabase = () => {
    const userInput = window.prompt(
      'This action will PERMANENTLY reset the database. Type "CONFIRM RESET" to proceed:',
    );
    if (userInput === "CONFIRM RESET") {
      setIsProcessing(true);
      try {
        // TODO: Connect to backend API
        // await fetch(`/api/admin/database/reset`, { method: 'POST' });
        alert("Database reset successfully!");
      } catch (error) {
        alert("Error resetting database. Please try again.");
        console.error(error);
      } finally {
        setIsProcessing(false);
      }
    } else if (userInput !== null) {
      alert("Incorrect confirmation text. Database reset cancelled.");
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
          <Link to="/admin-dashboard" className="hidden sm:block">
            <BackIcon />
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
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
        {/* Admin Profile Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-4 pb-6 border-b border-slate-200">
            <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">
              A
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {adminProfile.name}
              </h2>
              <p className="text-sm text-slate-600">{adminProfile.email}</p>
              <p className="text-xs text-green-600 font-medium mt-1">
                ● Online
              </p>
            </div>
          </div>
          <div className="pt-4 flex gap-2">
            <button
              onClick={handleEditProfile}
              className="flex-1 bg-slate-100 text-slate-700 py-2 rounded-lg font-medium text-sm hover:bg-slate-200 transition-colors"
            >
              Edit Profile
            </button>
            <button
              onClick={handleLogout}
              className="flex-1 bg-red-100 text-red-600 py-2 rounded-lg font-medium text-sm hover:bg-red-200 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Platform Settings */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 mb-6">
            Platform Settings
          </h2>

          <div className="space-y-6">
            {/* Commission Rate */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Commission Rate (%)
              </label>
              <input
                type="number"
                value={settings.commissionRate}
                onChange={(e) =>
                  handleSettingChange("commissionRate", e.target.value)
                }
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <p className="text-xs text-slate-500 mt-1">
                Percentage taken from each transaction
              </p>
            </div>

            {/* Min Payment */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Minimum Payment (₦)
              </label>
              <input
                type="number"
                value={settings.minPayment}
                onChange={(e) =>
                  handleSettingChange("minPayment", e.target.value)
                }
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* Max Payment */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Maximum Payment (₦)
              </label>
              <input
                type="number"
                value={settings.maxPayment}
                onChange={(e) =>
                  handleSettingChange("maxPayment", e.target.value)
                }
                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 mb-6">
            Notifications
          </h2>

          <div className="space-y-4">
            {/* Enable Notifications */}
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
              <div>
                <p className="font-medium text-slate-900">Push Notifications</p>
                <p className="text-sm text-slate-600 mt-1">
                  Send push notifications to users
                </p>
              </div>
              <button
                onClick={() =>
                  handleSettingChange(
                    "enableNotifications",
                    !settings.enableNotifications,
                  )
                }
                className={`relative inline-block h-8 w-14 rounded-full transition-all ${
                  settings.enableNotifications ? "bg-green-500" : "bg-slate-300"
                }`}
              >
                <div
                  className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow transition-transform ${
                    settings.enableNotifications
                      ? "translate-x-7"
                      : "translate-x-1"
                  }`}
                ></div>
              </button>
            </div>

            {/* Enable Emails */}
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
              <div>
                <p className="font-medium text-slate-900">
                  Email Notifications
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  Send email notifications to users
                </p>
              </div>
              <button
                onClick={() =>
                  handleSettingChange("enableEmails", !settings.enableEmails)
                }
                className={`relative inline-block h-8 w-14 rounded-full transition-all ${
                  settings.enableEmails ? "bg-green-500" : "bg-slate-300"
                }`}
              >
                <div
                  className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow transition-transform ${
                    settings.enableEmails ? "translate-x-7" : "translate-x-1"
                  }`}
                ></div>
              </button>
            </div>
          </div>
        </div>

        {/* System Settings */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 mb-6">
            System Settings
          </h2>

          <div className="space-y-4">
            {/* Maintenance Mode */}
            <div className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors">
              <div>
                <p className="font-medium text-slate-900">Maintenance Mode</p>
                <p className="text-sm text-slate-600 mt-1">
                  Take the platform offline for maintenance
                </p>
              </div>
              <button
                onClick={() =>
                  handleSettingChange(
                    "maintenanceMode",
                    !settings.maintenanceMode,
                  )
                }
                className={`relative inline-block h-8 w-14 rounded-full transition-all ${
                  settings.maintenanceMode ? "bg-red-600" : "bg-slate-300"
                }`}
              >
                <div
                  className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow transition-transform ${
                    settings.maintenanceMode ? "translate-x-7" : "translate-x-1"
                  }`}
                ></div>
              </button>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-200 bg-red-50">
          <h2 className="text-lg font-bold text-red-600 mb-4">Danger Zone</h2>
          <p className="text-sm text-slate-600 mb-4">
            These actions have serious consequences. Please proceed with
            caution.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleClearCache}
              disabled={isProcessing}
              className="flex-1 bg-red-100 text-red-600 py-2.5 rounded-lg font-medium hover:bg-red-200 transition-colors text-sm disabled:bg-red-50 disabled:text-red-400"
            >
              {isProcessing ? "Processing..." : "Clear Cache"}
            </button>
            <button
              onClick={handleResetDatabase}
              disabled={isProcessing}
              className="flex-1 bg-red-600 text-white py-2.5 rounded-lg font-medium hover:bg-red-700 transition-colors text-sm disabled:bg-red-500"
            >
              {isProcessing ? "Processing..." : "Reset Database"}
            </button>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex gap-3">
          <button
            onClick={handleSave}
            className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors"
          >
            Save Changes
          </button>
          <Link
            to="/admin-dashboard"
            className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-lg font-bold hover:bg-slate-200 transition-colors text-center"
          >
            Cancel
          </Link>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              Edit Profile
            </h2>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={editFormData.name}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, name: e.target.value })
                  }
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={editFormData.email}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, email: e.target.value })
                  }
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 bg-slate-100 text-slate-700 py-2.5 rounded-lg font-medium hover:bg-slate-200 transition-colors"
                disabled={isProcessing}
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateProfile}
                disabled={isProcessing}
                className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-blue-400"
              >
                {isProcessing ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 sm:hidden">
        <div className="flex items-center justify-around">
          <Link
            to="/admin-dashboard"
            className="flex-1 py-3 text-center text-slate-400 hover:text-slate-600"
          >
            <HomeIcon />
          </Link>
          <Link
            to="/admin-users"
            className="flex-1 py-3 text-center text-slate-400 hover:text-slate-600"
          >
            <UsersIcon />
          </Link>
          <Link
            to="/admin-reports"
            className="flex-1 py-3 text-center text-slate-400 hover:text-slate-600"
          >
            <DocumentsIcon />
          </Link>
          <Link
            to="/admin-settings"
            className="flex-1 py-3 text-center text-blue-600 font-medium"
          >
            <SettingsIcon />
          </Link>
        </div>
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
    </div>
  );
}

export default AdminSettings;
