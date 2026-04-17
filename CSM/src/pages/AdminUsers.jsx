import { Link } from "react-router-dom";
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

const SearchIcon = () => (
  <svg
    className="w-5 h-5 text-slate-400"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

const ChevronDownIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19 14l-7 7m0 0l-7-7m7 7V3"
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

function AdminUsers() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [users, setUsers] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const selectedRole = "All Users";

  // Fetch users on mount
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await userAPI.getAll();
        const allUsers = response?.data || response?.data?.users || [];
        const formattedUsers = allUsers.map((u) => ({
          id: u._id,
          name: `${u.firstName} ${u.lastName}`,
          email: u.email,
          role:
            u.role === "admin"
              ? "Admin"
              : u.role === "student"
                ? "Student"
                : "Client",
          joinDate: new Date(u.createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          }),
          status: u.isActive
            ? "ACTIVE"
            : u.status === "suspended"
              ? "SUSPENDED"
              : "INACTIVE",
        }));
        setUsers(formattedUsers);

        // Set notifications based on user stats
        setNotifications([
          {
            id: 1,
            message: `${formattedUsers.length} total users`,
            time: "Just now",
            unread: true,
          },
          {
            id: 2,
            message: `${formattedUsers.filter((u) => u.status === "SUSPENDED").length} suspended users`,
            time: "1 hour ago",
            unread: true,
          },
          {
            id: 3,
            message: "User list updated",
            time: "2 hours ago",
            unread: false,
          },
        ]);
      } catch (error) {
        console.error("Error fetching users:", error);
        setError("Failed to load users. Please ensure you're logged in as admin.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const matchSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRole =
      selectedRole === "All Users" || user.role === selectedRole;
    return matchSearch && matchRole;
  });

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
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 space-y-4">
        {/* Loading State */}
        {loading && (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-slate-600 mt-4">Loading users...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 p-6 rounded-xl">
            <p className="text-red-700 font-medium">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {/* Search and Filters */}
        {!loading && !error && (
          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 space-y-4">
          <div className="flex items-center gap-2 bg-slate-50 rounded-lg px-4 py-2.5">
            <SearchIcon />
            <input
              type="text"
              placeholder="Search users by name or email"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 bg-slate-50 outline-none text-slate-900 placeholder-slate-500"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button className="flex-1 sm:flex-none px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
              All Users
            </button>
            <button className="flex-1 sm:flex-none px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors flex items-center gap-2 justify-center">
              Role: Student <ChevronDownIcon />
            </button>
            <button className="flex-1 sm:flex-none px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors flex items-center gap-2 justify-center">
              Role: Client <ChevronDownIcon />
            </button>
          </div>

            <p className="text-sm text-slate-600">Manage {users.length} active accounts</p>
          </div>
        )}

        {/* Users List */}
        <div className="space-y-3">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full bg-slate-300 flex items-center justify-center text-slate-600 font-bold text-lg shrink-0">
                    {user.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900">{user.name}</h3>
                    <p className="text-sm text-slate-600">{user.email}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded">
                        {user.role}
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded font-medium ${
                          user.status === "ACTIVE"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {user.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="w-full sm:w-auto flex flex-col sm:items-end gap-2">
                  <p className="text-xs text-slate-500">
                    Joined {user.joinDate}
                  </p>
                  <Link
                    to={`/admin-user-details/${user.id}`}
                    className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg font-medium hover:bg-blue-200 transition-colors text-center text-sm"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredUsers.length === 0 && (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 text-center">
            <p className="text-slate-600">
              No users found matching your search.
            </p>
          </div>
        )}
      </div>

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
            className="flex-1 py-3 text-center text-blue-600 font-medium"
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
            className="flex-1 py-3 text-center text-slate-400 hover:text-slate-600"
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

export default AdminUsers;
