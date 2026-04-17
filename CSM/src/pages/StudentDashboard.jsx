import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { userAPI, jobAPI, messageAPI } from "../utils/api";

const BellIcon = () => (
  <svg
    className="w-6 h-6 text-gray-500 hover:text-gray-700 cursor-pointer transition-colors"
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
const DocumentIcon = () => (
  <svg
    className="w-6 h-6 text-blue-500"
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
const HourglassIcon = () => (
  <svg
    className="w-6 h-6 text-orange-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);
const StarIcon = () => (
  <svg
    className="w-6 h-6 text-green-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
    />
  </svg>
);
const CheckCircleIcon = () => (
  <svg
    className="w-5 h-5 text-green-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);
const CashIcon = () => (
  <svg
    className="w-5 h-5 text-orange-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
    />
  </svg>
);
const PencilIcon = () => (
  <svg
    className="w-5 h-5 text-slate-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
    />
  </svg>
);

// Bottom Nav Icons
const HomeOutline = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-blue-600"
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
const BriefcaseOutline = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-slate-400"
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
const BrainOutline = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-slate-400 group-hover:text-slate-600 transition-colors"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
    />
    <line
      strokeLinecap="round"
      strokeLinejoin="round"
      x1="9"
      y1="21"
      x2="15"
      y2="21"
    />
  </svg>
);
const UserOutline = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-slate-400"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
    />
  </svg>
);

function StudentDashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, loading: authLoading } = useAuth();
  const [stats, setStats] = useState({
    activeJobs: 0,
    pendingRequests: 0,
    rating: 0,
  });
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);

        // Fetch stats
        const jobsResponse = await jobAPI.getAll({
          status: "open",
          appliedBy: user?._id,
        });
        const userResponse = await userAPI.getById(user?._id);

        setStats({
          activeJobs: Array.isArray(jobsResponse) ? jobsResponse.length : 0,
          pendingRequests: userResponse?.applications?.length || 0,
          rating: userResponse?.rating || 0,
        });

        // Fetch recommended jobs (top 2 open jobs)
        const allJobs = await jobAPI.getAll();
        const topJobs = (Array.isArray(allJobs) ? allJobs : [])
          .filter((job) => job.status === "open")
          .slice(0, 2);
        setRecommendedJobs(topJobs);

        // Fetch recent activity from conversations
        try {
          const conversations = await messageAPI.getConversations();
          const activities = (Array.isArray(conversations) ? conversations : [])
            .slice(0, 3)
            .map((conv) => ({
              id: conv._id,
              type: "message",
              title: `Message from ${conv.participantName || "User"}`,
              description: "New message received",
              timestamp: conv.lastMessage?.createdAt,
              icon: "message",
              link: "/student-messages",
            }));
          setRecentActivity(activities);
        } catch (err) {
          console.log("No conversations fetched");
          setRecentActivity([]);
        }

        setError(null);
      } catch (err) {
        setError("Failed to load dashboard stats");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (user?._id) {
      fetchAllData();
    }
  }, [user?._id]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  const displayName = user?.firstName || "Student";
  const displayInitial = user?.firstName?.charAt(0) || "S";

  return (
    <div className="min-h-screen bg-slate-50 pb-20 sm:pb-6">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-slate-100 px-4 sm:px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="sm:hidden p-2 hover:bg-slate-50 rounded-xl transition"
          >
            <MenuIcon />
          </button>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Hi, {displayName} 👋
          </h1>
        </div>
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            to="/student-messages"
            className="relative p-2 hover:bg-slate-50 rounded-lg transition"
            title="Messages"
          >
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
                d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
              />
            </svg>
          </Link>
          <button className="p-2 hover:bg-slate-50 rounded-lg transition">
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
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </button>
        </div>

        {/* Notifications and Profile Links */}
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            to="/student-notifications"
            className="relative hidden sm:block p-2 hover:bg-slate-50 rounded-lg transition"
            title="Notifications"
          >
            <BellIcon />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </Link>
          <Link
            to="/student-profile"
            className="w-10 h-10 rounded-full bg-slate-200 border border-slate-300 overflow-hidden flex items-center justify-center hover:bg-slate-300 transition-colors"
          >
            <span className="text-slate-600 font-bold">{displayInitial}</span>
          </Link>
        </div>
      </div>

      <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 mt-6 space-y-6">
        {/* Metrics Overview Cards */}
        <div className="grid grid-cols-1 gap-4">
          {/* Active Jobs */}
          <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500 mb-1">
                Active Jobs
              </p>
              <p className="text-3xl font-extrabold text-slate-900">
                {loading ? "-" : stats.activeJobs}
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
              <DocumentIcon />
            </div>
          </div>

          {/* Pending Requests */}
          <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500 mb-1">
                Pending Requests
              </p>
              <p className="text-3xl font-extrabold text-slate-900">
                {loading ? "-" : stats.pendingRequests}
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center">
              <HourglassIcon />
            </div>
          </div>

          {/* Rating */}
          <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500 mb-1">
                Rating
              </p>
              <p className="text-3xl font-extrabold text-slate-900 tracking-tight">
                {loading ? "-" : stats.rating.toFixed(1)}
                <span className="text-lg text-slate-400 font-bold">/5</span>
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center">
              <StarIcon />
            </div>
          </div>
        </div>

        {/* Recent Activity List */}
        <div>
          <div className="flex items-center justify-between mb-4 mt-2">
            <h2 className="text-lg font-bold text-slate-900">
              Recent Activity
            </h2>
            <Link
              to="/student-notifications"
              className="text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              View All
            </Link>
          </div>
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-2 space-y-1">
            {recentActivity.length === 0 ? (
              <div className="p-6 text-center text-slate-500">
                <p className="text-sm">No recent activity yet</p>
              </div>
            ) : (
              recentActivity.map((activity) => (
                <Link
                  key={activity.id}
                  to={activity.link || "/student-messages"}
                  className="p-4 flex items-start sm:items-center gap-4 hover:bg-slate-50 rounded-2xl transition cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 mt-1 sm:mt-0">
                    {activity.type === "message" ? (
                      <DocumentIcon />
                    ) : (
                      <CheckCircleIcon />
                    )}
                  </div>
                  <div className="flex-1 min-w-0 pr-4">
                    <p className="text-[15px] font-bold text-slate-900 truncate">
                      {activity.title}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      {activity.description}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <span className="text-xs text-slate-400 font-medium">
                      {activity.timestamp
                        ? new Date(activity.timestamp).toLocaleDateString()
                        : "Recently"}
                    </span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>

        {/* Campus Ranking Callout */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-6 sm:p-7 shadow-lg shadow-blue-200">
          <h3 className="text-lg font-bold text-white mb-2">Campus Ranking</h3>
          <p className="text-blue-100 text-sm leading-relaxed max-w-[90%] mb-6">
            You are in the top 5% of student designers this month!
          </p>
          <div className="flex items-center gap-4">
            <span className="text-4xl font-black text-white">#12</span>
            <span className="px-3 py-1 bg-white/20 text-white text-xs font-bold rounded-full top-1 relative">
              Global Rank
            </span>
          </div>
        </div>

        {/* Recommended For You */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 sm:p-7">
          <h3 className="text-[10px] tracking-[0.15em] uppercase font-bold text-slate-400 mb-5">
            Recommended For You
          </h3>

          <div className="space-y-3 mb-6">
            {recommendedJobs.length === 0 ? (
              <div className="py-6 text-center text-slate-500">
                <p className="text-sm">No jobs available right now</p>
              </div>
            ) : (
              recommendedJobs.map((job) => (
                <Link
                  key={job._id}
                  to="/student-job-description"
                  state={{ request: job }}
                  className="flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50 transition group -mx-2"
                >
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 font-mono text-xs border border-slate-200 flex-shrink-0">
                    💼
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {job.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">
                      {job.budget || "₦TBD"} • {job.client || "Posted"}
                    </p>
                  </div>
                  <svg
                    className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              ))
            )}
          </div>

          <Link
            to="/student-jobs"
            className="block w-full text-center py-3.5 border-2 border-slate-100 text-slate-700 font-bold text-sm rounded-2xl hover:bg-slate-50 transition"
          >
            Explore Marketplace
          </Link>
        </div>
      </div>

      {/* Mobile Bottom Navigation Menu */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 flex justify-around items-center px-2 py-3 pb-safe z-20 sm:hidden">
        <Link
          to="/student-dashboard"
          className="flex flex-col items-center p-1"
        >
          <HomeOutline />
          <span className="text-[10px] font-bold text-blue-600">Home</span>
        </Link>
        <Link
          to="/student-jobs"
          className="flex flex-col items-center p-1 group"
        >
          <BriefcaseOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Jobs
          </span>
        </Link>
        <Link
          to="/student-skills"
          className="flex flex-col items-center p-1 group"
        >
          <BrainOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Skills
          </span>
        </Link>
        <Link
          to="/student-profile"
          className="flex flex-col items-center p-1 group"
        >
          <UserOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Profile
          </span>
        </Link>
      </div>

      {/* Mobile Sidebar Menu */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 sm:hidden transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="fixed inset-y-0 left-0 w-64 bg-white shadow-xl flex flex-col transform transition-transform"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
              <span className="text-xl font-bold text-blue-600 tracking-tight">
                CSM Menu
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-500 hover:text-slate-700"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-4">
              <nav className="space-y-1 px-3">
                <Link
                  to="/student-skills"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-4 py-3 text-slate-700 font-medium rounded-xl hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  My Skills
                </Link>
                <Link
                  to="/student-jobs"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-4 py-3 text-slate-700 font-medium rounded-xl hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  Request Manager
                </Link>
                <Link
                  to="/student-payment-history"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-4 py-3 text-slate-700 font-medium rounded-xl hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  Payment History
                </Link>
                <Link
                  to="/student-settings"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-4 py-3 text-slate-700 font-medium rounded-xl hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  Account Settings
                </Link>
                <Link
                  to="/student-support"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-4 py-3 text-slate-700 font-medium rounded-xl hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  Support
                </Link>
              </nav>
            </div>
            <div className="p-4 border-t border-slate-100">
              <Link
                to="/login"
                className="flex items-center px-4 py-3 text-red-600 font-medium rounded-xl hover:bg-red-50 transition"
              >
                Logout
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentDashboard;
