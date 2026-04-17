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

function AdminReports() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("pending");
  const [selectedReport, setSelectedReport] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [reports, setReports] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // Fetch reports on mount
  useEffect(() => {
    const fetchReports = async () => {
      try {
        // Fetch users to find flagged/reported ones
        const response = await userAPI.getAll();
        const allUsers = response?.data?.users || [];

        // Create reports from flagged users
        const generatedReports = allUsers
          .filter(
            (u) =>
              u.flagged || u.status === "suspended" || u.reports?.length > 0,
          )
          .map((u, idx) => ({
            id: idx + 1,
            title: u.reports?.[0]?.reason || "User account flagged",
            reporter: "System",
            reported: `${u.firstName} ${u.lastName}`,
            priority: u.status === "suspended" ? "URGENT" : "HIGH",
            status: u.status === "suspended" ? "resolved" : "pending",
            time: u.updatedAt
              ? new Date(u.updatedAt).toLocaleDateString()
              : "Recently",
            bgColor: u.status === "suspended" ? "bg-red-50" : "bg-yellow-50",
            borderColor:
              u.status === "suspended" ? "border-red-200" : "border-yellow-200",
          }));

        setReports(
          generatedReports.length > 0
            ? generatedReports
            : [
                {
                  id: 1,
                  title: "No pending reports",
                  reporter: "System",
                  reported: "All users",
                  priority: "LOW",
                  status: "pending",
                  time: "Now",
                  bgColor: "bg-blue-50",
                  borderColor: "border-blue-200",
                },
              ],
        );

        // Set notifications
        setNotifications([
          {
            id: 1,
            message: `${generatedReports.filter((r) => r.status === "pending").length} pending reports`,
            time: "Just now",
            unread: true,
          },
          {
            id: 2,
            message: `${generatedReports.filter((r) => r.status === "resolved").length} resolved reports`,
            time: "1 hour ago",
            unread: true,
          },
          {
            id: 3,
            message: "Reports list updated",
            time: "2 hours ago",
            unread: false,
          },
        ]);
      } catch (error) {
        console.error("Error fetching reports:", error);
      }
    };

    fetchReports();
  }, []);

  const filteredReports = reports.filter(
    (report) => report.status === activeFilter,
  );

  const handleViewDetails = (report) => {
    setSelectedReport(report);
    setShowDetailsModal(true);
  };

  const handleDismiss = async (reportId) => {
    if (
      !window.confirm(
        "Are you sure you want to dismiss this report? This action cannot be undone.",
      )
    ) {
      return;
    }

    setIsProcessing(true);
    try {
      // TODO: Uncomment when backend is ready
      // await fetch(`/api/admin/reports/${reportId}/dismiss`, { method: 'POST' });
      console.log(`Dismissing report ${reportId}`);
      alert("Report dismissed successfully!");
      // Refresh reports list here
    } catch (error) {
      alert("Error dismissing report. Please try again.");
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "HIGH":
        return "bg-yellow-100 text-yellow-800";
      case "URGENT":
        return "bg-red-100 text-red-800";
      case "OPERATIONAL":
        return "bg-green-100 text-green-800";
      case "MEDIUM":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-slate-100 text-slate-800";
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
          <h1 className="text-2xl font-bold text-slate-900">
            Reports & Complaints
          </h1>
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
        {/* Page Description */}
        <div>
          <p className="text-slate-600 text-sm">
            Review and manage incidents across the platform.
          </p>
        </div>
        {/* Filter Tabs */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveFilter("pending")}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              activeFilter === "pending"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Pending 12
          </button>
          <button
            onClick={() => setActiveFilter("resolved")}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              activeFilter === "resolved"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Resolved
          </button>
        </div>

        {/* Reports List */}
        <div className="space-y-4">
          {filteredReports.length > 0 ? (
            filteredReports.map((report) => (
              <div
                key={report.id}
                className={`${report.bgColor} border ${report.borderColor} p-5 rounded-xl shadow-sm`}
              >
                {/* Image placeholder */}
                <div className="h-32 bg-linear-to-r from-slate-200 to-slate-300 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-slate-400 text-sm">
                    Report Thumbnail
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 text-lg mb-2">
                      Report by {report.reporter}
                    </h3>
                    <p className="text-sm text-slate-600 mb-3">
                      <span className="font-medium text-slate-700">
                        Reported User:
                      </span>{" "}
                      {report.reported}
                    </p>
                    <p className="text-sm text-slate-600 mb-3">
                      <span className="font-medium text-slate-700">
                        Reason:
                      </span>{" "}
                      {report.title}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${getPriorityColor(report.priority)}`}
                  >
                    {report.priority}
                  </span>
                </div>

                <div className="text-xs text-slate-500 mb-4">
                  Submitted {report.time}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleViewDetails(report)}
                    className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    {activeFilter === "pending"
                      ? "View Details"
                      : "View Report"}
                  </button>
                  {activeFilter === "pending" && (
                    <button
                      onClick={() => handleDismiss(report.id)}
                      disabled={isProcessing}
                      className="flex-1 bg-slate-200 text-slate-700 py-2.5 rounded-lg font-medium hover:bg-slate-300 transition-colors disabled:bg-slate-100 disabled:text-slate-400"
                    >
                      {isProcessing ? "Dismissing..." : "Dismiss"}
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 text-center">
              <p className="text-slate-600">No {activeFilter} reports found.</p>
            </div>
          )}
        </div>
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
            className="flex-1 py-3 text-center text-slate-400 hover:text-slate-600"
          >
            <UsersIcon />
          </Link>
          <Link
            to="/admin-reports"
            className="flex-1 py-3 text-center text-blue-600 font-medium"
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

      {/* Report Details Modal */}
      {showDetailsModal && selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-900">
                Report Details
              </h2>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            {/* Report Image */}
            <div className="h-40 bg-linear-to-r from-slate-200 to-slate-300 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-slate-400 text-sm">Report Thumbnail</span>
            </div>

            {/* Report Information */}
            <div className="space-y-4 mb-6">
              <div>
                <p className="text-sm font-semibold text-slate-700">
                  Report Summary
                </p>
                <p className="text-slate-900 mt-1">{selectedReport.title}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    Reporter
                  </p>
                  <p className="text-slate-900 mt-1">
                    {selectedReport.reporter}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    Reported User
                  </p>
                  <p className="text-slate-900 mt-1">
                    {selectedReport.reported}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    Priority
                  </p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold mt-1 ${
                      selectedReport.priority === "HIGH"
                        ? "bg-yellow-100 text-yellow-800"
                        : selectedReport.priority === "URGENT"
                          ? "bg-red-100 text-red-800"
                          : selectedReport.priority === "OPERATIONAL"
                            ? "bg-green-100 text-green-800"
                            : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {selectedReport.priority}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    Submitted
                  </p>
                  <p className="text-slate-900 mt-1">{selectedReport.time}</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-700">Status</p>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold mt-1 ${
                    selectedReport.status === "pending"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-green-100 text-green-800"
                  }`}
                >
                  {selectedReport.status.charAt(0).toUpperCase() +
                    selectedReport.status.slice(1)}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowDetailsModal(false)}
                className="flex-1 bg-slate-100 text-slate-700 py-2.5 rounded-lg font-medium hover:bg-slate-200 transition-colors"
              >
                Close
              </button>
              {selectedReport.status === "pending" && (
                <button
                  onClick={() => {
                    handleDismiss(selectedReport.id);
                    setShowDetailsModal(false);
                  }}
                  disabled={isProcessing}
                  className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-blue-400"
                >
                  {isProcessing ? "Processing..." : "Dismiss Report"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminReports;
