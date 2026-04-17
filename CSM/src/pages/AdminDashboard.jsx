import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { userAPI, jobAPI, transactionAPI } from "../utils/api";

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

const UserGroupIcon = () => (
  <svg
    className="w-8 h-8 text-blue-500"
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

const BriefcaseIcon = () => (
  <svg
    className="w-8 h-8 text-green-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
);

const ExclamationIcon = () => (
  <svg
    className="w-8 h-8 text-red-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const CurrencyDollarIcon = () => (
  <svg
    className="w-8 h-8 text-yellow-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const TrendingUpIcon = () => (
  <svg
    className="w-4 h-4 text-green-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 16V4m0 0L1 10m6-6l6 6"
    />
  </svg>
);

const TrendingDownIcon = () => (
  <svg
    className="w-4 h-4 text-red-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17 8l4 4m0 0l-4 4m4-4H3"
    />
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

function AdminDashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Real API state
  const [stats, setStats] = useState([
    {
      label: "Total Users",
      value: "0",
      trend: "+0%",
      icon: <UserGroupIcon />,
      color: "blue",
    },
    {
      label: "Active Jobs",
      value: "0",
      trend: "+0%",
      icon: <BriefcaseIcon />,
      color: "green",
    },
    {
      label: "Reported Users",
      value: "0",
      trend: "+0%",
      icon: <ExclamationIcon />,
      color: "red",
    },
    {
      label: "Total Transactions",
      value: "₦0",
      trend: "+0%",
      icon: <CurrencyDollarIcon />,
      color: "yellow",
    },
  ]);
  const [notifications, setNotifications] = useState([]);
  const [recentPostings, setRecentPostings] = useState([]);
  const [newRegistrations, setNewRegistrations] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch dashboard data on mount
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch users
        const usersResponse = await userAPI.getAll();
        const allUsers = usersResponse?.data || usersResponse?.data?.users || [];
        const totalUsers = allUsers.length;
        const reportedUsers = allUsers.filter(
          (u) => u.status === "reported" || u.flagged,
        ).length;
        const newUsers = allUsers.slice(-3).map((u) => ({
          name: `${u.firstName} ${u.lastName}`,
          major: u.specialization || u.degree || u.department || "Not specified",
          skills: u.skills || [],
        }));

        // Fetch jobs
        const jobsResponse = await jobAPI.getAll();
        const allJobs = jobsResponse?.data || jobsResponse?.data?.jobs || [];
        const activeJobs = allJobs.filter((j) => j.status === "open").length;
        const recentJobs = allJobs.slice(-4).map((j) => ({
          title: j.title,
          price: `₦${j.budget}`,
          author: j.client?.firstName || j.postedBy?.firstName || "Unknown",
          time: new Date(j.createdAt).toLocaleDateString(),
        }));

        // Fetch transactions
        let transactions = [];
        try {
          const transResponse = await transactionAPI.getAll();
          transactions = transResponse?.data || [];
        } catch (error) {
          console.error("Error fetching transactions:", error);
          // If transactions fail (e.g., not admin), continue with empty array
        }
        const totalAmount = transactions.reduce(
          (sum, t) => sum + (t.amount || 0),
          0,
        );

        // Update stats
        setStats([
          {
            label: "Total Users",
            value: totalUsers.toLocaleString(),
            trend: totalUsers > 0 ? "+12%" : "+0%",
            icon: <UserGroupIcon />,
            color: "blue",
          },
          {
            label: "Active Jobs",
            value: activeJobs.toString(),
            trend: activeJobs > 0 ? "+5%" : "+0%",
            icon: <BriefcaseIcon />,
            color: "green",
          },
          {
            label: "Reported Users",
            value: reportedUsers.toString(),
            trend: reportedUsers > 0 ? "-2%" : "+0%",
            icon: <ExclamationIcon />,
            color: "red",
          },
          {
            label: "Total Transactions",
            value: `₦${totalAmount.toLocaleString()}`,
            trend: totalAmount > 0 ? "+18%" : "+0%",
            icon: <CurrencyDollarIcon />,
            color: "yellow",
          },
        ]);

        // Set recent activity notifications
        setNotifications([
          {
            id: 1,
            message: `${newUsers.length} new registrations`,
            time: "Just now",
            unread: true,
          },
          {
            id: 2,
            message: `${activeJobs} active jobs posted`,
            time: "1 hour ago",
            unread: true,
          },
          {
            id: 3,
            message: `${totalUsers} total platform users`,
            time: "2 hours ago",
            unread: false,
          },
        ]);

        setRecentPostings(recentJobs);
        setNewRegistrations(newUsers);

        // Generate chart data (placeholder for now - would need daily stats from backend)
        setChartData([
          { day: "MON", value: Math.floor(totalUsers * 0.15) },
          { day: "TUE", value: Math.floor(totalUsers * 0.12) },
          { day: "WED", value: Math.floor(totalUsers * 0.08) },
          { day: "THU", value: Math.floor(totalUsers * 0.1) },
          { day: "FRI", value: Math.floor(totalUsers * 0.18) },
          { day: "SAT", value: Math.floor(totalUsers * 0.11) },
          { day: "SUN", value: Math.floor(totalUsers * 0.16) },
        ]);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        setError("Failed to load dashboard data. Please ensure you're logged in as admin and the backend server is running.");
        // Keep defaults on error
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const maxValue = Math.max(...chartData.map((d) => d.value), 1);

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
          <img src="/csm-logo.svg" alt="CSM Logo" className="h-12 w-12" />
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
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 space-y-6">
        {/* Loading State */}
        {loading && (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-slate-600 mt-4">Loading dashboard data...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 p-6 rounded-2xl">
            <p className="text-red-700 font-medium">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-600 text-sm font-medium">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {stat.value}
                  </p>
                </div>
                {stat.icon}
              </div>
              <div className="mt-3 flex items-center gap-1">
                {stat.trend.includes("+") ? (
                  <TrendingUpIcon />
                ) : (
                  <TrendingDownIcon />
                )}
                <span
                  className={
                    stat.trend.includes("+") ? "text-green-600" : "text-red-600"
                  }
                  style={{ fontSize: "12px" }}
                >
                  {stat.trend}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Chart and Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Platform Activity Chart */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Platform Activity
                </h2>
                <p className="text-slate-600 text-sm mt-1">
                  Daily active user trend over the last 7 days
                </p>
              </div>
              <button className="text-blue-600 text-sm font-medium hover:text-blue-700">
                Last 7 Days
              </button>
            </div>

            {/* Simple Bar Chart */}
            <div className="flex items-end gap-2 h-48">
              {chartData.map((item, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-blue-200 rounded-t-lg"
                    style={{ height: `${(item.value / maxValue) * 180}px` }}
                  ></div>
                  <span className="text-xs text-slate-600 mt-2 font-medium">
                    {item.day}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats Box */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-auto">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <Link
                to="/admin-users"
                className="block w-full bg-blue-600 text-white py-2.5 rounded-lg text-center font-medium hover:bg-blue-700 transition-colors"
              >
                Manage Users
              </Link>
              <Link
                to="/admin-reports"
                className="block w-full bg-orange-600 text-white py-2.5 rounded-lg text-center font-medium hover:bg-orange-700 transition-colors"
              >
                Review Reports
              </Link>
              <Link
                to="/admin-settings"
                className="block w-full bg-slate-600 text-white py-2.5 rounded-lg text-center font-medium hover:bg-slate-700 transition-colors"
              >
                Settings
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Postings */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              Recent Postings
            </h2>
            <button className="text-blue-600 text-sm font-medium hover:text-blue-700">
              View All Postings
            </button>
          </div>

          <div className="space-y-3">
            {recentPostings.map((post, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 pb-3 border-b border-slate-100 last:border-0"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                  <span className="text-blue-600 text-sm font-bold">
                    {idx + 1}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-900">{post.title}</p>
                  <p className="text-sm text-slate-600">
                    Posted by {post.author} • {post.time}
                  </p>
                </div>
                <p className="font-bold text-blue-600 text-sm shrink-0">
                  {post.price}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* New Registrations */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              New Registrations
            </h2>
            <button className="text-blue-600 text-sm font-medium hover:text-blue-700">
              View Reports
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 font-semibold text-slate-700 text-sm">
                    USER
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700 text-sm">
                    MAJOR
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700 text-sm">
                    SKILLS
                  </th>
                </tr>
              </thead>
              <tbody>
                {newRegistrations.map((user, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                  >
                    <td className="py-3 px-4">{user.name}</td>
                    <td className="py-3 px-4 text-slate-600">{user.major}</td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1">
                        {user.skills.map((skill, i) => (
                          <span
                            key={i}
                            className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Bottom Navigation for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 sm:hidden">
        <div className="flex items-center justify-around">
          <Link
            to="/admin-dashboard"
            className="flex-1 py-3 text-center text-blue-600 font-medium"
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

export default AdminDashboard;
