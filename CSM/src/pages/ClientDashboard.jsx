import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { jobAPI, messageAPI } from "../utils/api";

const LogoIcon = () => (
  <svg
    className="w-8 h-8 text-blue-600"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 14l9-5-9-5-9 5 9 5zm0 0v6m0-6l-6.16 3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 006.496-1.576 12.083 12.083 0 01.665-6.479L12 14z"
    />
  </svg>
);

const SearchIcon = () => (
  <svg
    className="w-5 h-5 text-gray-400"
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

const BriefcaseIcon = () => (
  <svg
    className="w-6 h-6 text-blue-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
);

const UserPlusIcon = () => (
  <svg
    className="w-6 h-6 text-green-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
    />
  </svg>
);

const CashIcon = () => (
  <svg
    className="w-6 h-6 text-orange-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
    />
  </svg>
);

const DocumentIcon = () => (
  <svg
    className="w-5 h-5 text-blue-500"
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
const ChatIcon = () => (
  <svg
    className="w-5 h-5 text-purple-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
    />
  </svg>
);
const VideoCameraIcon = () => (
  <svg
    className="w-5 h-5 text-blue-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
    />
  </svg>
);
const PlusCircleIcon = () => (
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
      d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);
const CompassIcon = () => (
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
      d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);
const ReceiptIcon = () => (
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
const LightbulbIcon = () => (
  <svg
    className="w-5 h-5 text-blue-500"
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
  </svg>
);

// Bottom Nav Icons
const HomeSolid = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-blue-600"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
  </svg>
);
const SearchOutline = () => (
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
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);
const ChatOutline = () => (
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
      d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
    />
  </svg>
);
const UserOutline = () => (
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
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
    />
  </svg>
);

function ClientDashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, loading: authLoading } = useAuth();
  const [stats, setStats] = useState({
    postedJobs: 0,
    activeHires: 0,
    totalSpent: 0,
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [activeProjects, setActiveProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);

        const userId = user?._id || user?.id;
        if (!userId) {
          console.log("No user ID found in dashboard");
          setError("Unable to load dashboard - no user ID");
          return;
        }

        console.log("Fetching jobs for user:", userId);
        const jobsResponse = await jobAPI.getByClient(userId);
        console.log("Jobs response:", jobsResponse);

        const jobsData = jobsResponse?.data || [];
        const jobsList = Array.isArray(jobsData) ? jobsData : [];

        const postedCount = jobsList.length;
        const activeCount =
          jobsList.filter((j) => j.status === "in-progress")?.length || 0;

        setStats({
          postedJobs: postedCount,
          activeHires: activeCount,
          totalSpent: 0, // Would need transaction data
        });

        // Get active/in-progress projects
        const activeJobs = jobsList
          .filter((job) => job.status === "in-progress")
          .slice(0, 1);
        setActiveProjects(activeJobs);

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
              link: "/client-messages",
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

    if (user?._id || user?.id) {
      fetchAllData();
    }
  }, [user?._id]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  const displayName = user?.firstName || "Client";
  const displayInitial = user?.firstName?.charAt(0)?.toUpperCase() || "C";

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans mb-20 sm:mb-12">
      {/* Top Navbar Area */}
      <div className="bg-white px-4 py-3 flex items-center justify-between shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-3">
          {/* Hamburger Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 -ml-2 hover:bg-slate-100 rounded-lg transition-colors sm:hidden"
            aria-label="Open menu"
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
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          <Link to="/" className="flex items-center gap-2">
            <LogoIcon />
            <span className="text-2xl font-bold text-blue-600 tracking-tight">
              CSM
            </span>
          </Link>
        </div>
        <div className="flex-1 max-w-xl mx-4 relative hidden sm:block">
          <span className="absolute left-3 top-1/2 -translate-y-1/2">
            <SearchIcon />
          </span>
          <input
            type="text"
            placeholder="Search freelancers, skills, or services..."
            className="w-full pl-10 pr-4 py-2 bg-gray-100 border-transparent rounded-full text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
          />
        </div>
        <div className="flex items-center gap-4">
          <Link
            to="/client-notifications"
            className="relative hover:opacity-80 transition-opacity"
            aria-label="Notifications"
          >
            <BellIcon />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </Link>
          <Link
            to="/client-profile"
            className="w-8 h-8 rounded-full bg-orange-200 border border-gray-200 overflow-hidden flex items-center justify-center cursor-pointer hover:bg-orange-300 transition-colors"
          >
            <span className="text-orange-800 font-bold text-sm">
              {displayInitial}
            </span>
          </Link>
        </div>
      </div>

      <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 mt-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Welcome back, {displayName}!
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Here is what's happening with your projects.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {/* Metrics Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Posted Jobs Card */}
          <Link
            to="/client-orders"
            className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md hover:-translate-y-0.5 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
              <BriefcaseIcon />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Posted Jobs
              </p>
              <p className="text-2xl font-bold text-slate-900">
                {loading ? "-" : stats.postedJobs}
              </p>
            </div>
          </Link>

          {/* Active Hires Card */}
          <Link
            to="/client-orders"
            className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md hover:-translate-y-0.5 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
              <UserPlusIcon />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Active Hires
              </p>
              <p className="text-2xl font-bold text-slate-900">
                {loading ? "-" : stats.activeHires}
              </p>
            </div>
          </Link>

          {/* Total Spent Card */}
          <Link
            to="/client-payment-history"
            className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md hover:-translate-y-0.5 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center">
              <CashIcon />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Total Spent
              </p>
              <p className="text-2xl font-bold text-slate-900">
                ₦{loading ? "-" : stats.totalSpent.toLocaleString()}
              </p>
            </div>
          </Link>
        </div>

        {/* Recent Activity */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              Recent Activity
            </h2>
            <Link
              to="/client-notifications"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View All
            </Link>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 divide-y divide-slate-100">
            {recentActivity.length === 0 ? (
              <div className="p-6 text-center text-slate-500">
                <p className="text-sm">No recent activity yet</p>
              </div>
            ) : (
              recentActivity.map((activity) => (
                <Link
                  key={activity.id}
                  to={activity.link || "/client-messages"}
                  className="p-4 sm:p-5 flex items-start sm:items-center gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 mt-1 sm:mt-0">
                    <DocumentIcon />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900">
                      {activity.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {activity.timestamp
                        ? new Date(activity.timestamp).toLocaleDateString()
                        : "Recently"}
                    </p>
                  </div>
                  <svg
                    className="w-4 h-4 text-slate-400 flex-shrink-0 hidden sm:block"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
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
        </div>

        {/* Active Projects */}
        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Active Projects
          </h2>
          {activeProjects.length === 0 ? (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center text-slate-500">
              <p className="text-sm">No active projects right now</p>
            </div>
          ) : (
            activeProjects.map((project) => (
              <div
                key={project._id}
                className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0">
                  <VideoCameraIcon />
                </div>
                <div className="flex-1 min-w-0 w-full">
                  <h3 className="text-base font-bold text-slate-900 truncate">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-500">
                    Status:{" "}
                    <span className="text-blue-600 font-semibold">
                      {project.status}
                    </span>
                  </p>

                  <div className="mt-4 sm:hidden block w-full">
                    <div className="flex justify-between items-end mb-1">
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Budget
                      </span>
                      <span className="text-xs font-bold text-slate-900">
                        {project.budget || "TBD"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="hidden sm:block min-w-[140px]">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-bold text-slate-400 tracking-wider">
                      BUDGET
                    </span>
                    <span className="text-xs font-bold text-slate-900">
                      {project.budget || "TBD"}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <Link
              to="/client-search"
              className="w-full bg-blue-600 text-white rounded-2xl p-4 flex items-center gap-3 font-bold hover:bg-blue-700 transition shadow-sm shadow-blue-200 active:scale-[0.98]"
            >
              <CompassIcon />
              Find Students
            </Link>
            <Link
              to="/client-orders"
              className="w-full bg-white text-slate-900 border border-slate-200 rounded-2xl p-4 flex items-center gap-3 font-bold hover:bg-slate-50 transition shadow-sm active:scale-[0.98]"
            >
              <ReceiptIcon />
              View Orders
            </Link>
            <Link
              to="/client-messages"
              className="w-full bg-white text-slate-900 border border-slate-200 rounded-2xl p-4 flex items-center gap-3 font-bold hover:bg-slate-50 transition shadow-sm active:scale-[0.98]"
            >
              <ChatIcon />
              Messages
            </Link>
          </div>
        </div>

        {/* Campus Talent Insights Box */}
        <div className="bg-blue-50/80 border border-blue-100 rounded-2xl p-5 mb-8">
          <h3 className="font-bold text-slate-900 mb-2">
            Campus Talent Insights
          </h3>
          <p className="text-sm text-slate-600 mb-4 leading-relaxed">
            Engineering students are currently 20% more likely to accept weekend
            projects.
          </p>
          <div className="bg-white rounded-xl p-3 flex gap-3 shadow-sm">
            <div className="mt-0.5">
              <LightbulbIcon />
            </div>
            <p className="text-xs text-slate-700 font-medium">
              Try posting between 4PM - 6PM for 2x faster responses.
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 flex justify-around items-center px-2 py-3 pb-safe z-20 sm:hidden">
        <Link to="/client-dashboard" className="flex flex-col items-center p-1">
          <HomeSolid />
          <span className="text-[10px] font-bold text-blue-600">Home</span>
        </Link>
        <Link
          to="/client-search"
          className="flex flex-col items-center p-1 group"
        >
          <SearchOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Search
          </span>
        </Link>
        <Link
          to="/client-messages"
          className="flex flex-col items-center p-1 group"
        >
          <ChatOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Messages
          </span>
        </Link>
        <Link
          to="/client-profile"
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
                  to="/client-search"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-4 py-3 text-slate-700 font-medium rounded-xl hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  Find Students
                </Link>
                <Link
                  to="/client-orders"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-4 py-3 text-slate-700 font-medium rounded-xl hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  My Orders
                </Link>
                <Link
                  to="/client-payment-history"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-4 py-3 text-slate-700 font-medium rounded-xl hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  Payment History
                </Link>
                <Link
                  to="/client-settings"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-4 py-3 text-slate-700 font-medium rounded-xl hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  Account Settings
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

export default ClientDashboard;
