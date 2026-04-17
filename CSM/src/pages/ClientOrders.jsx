import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { jobAPI } from "../utils/api";

const ArrowLeftIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10 19l-7-7m0 0l7-7m-7 7h18"
    />
  </svg>
);

function ClientOrders() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError(null);

        if (!user?._id && !user?.id) {
          console.log("No user ID found. User object:", user);
          setOrders([]);
          return;
        }

        const userId = user._id || user.id;
        console.log("=== FETCHING CLIENT ORDERS ===");
        console.log("User object:", user);
        console.log("User ID being used:", userId);
        console.log("User ID type:", typeof userId);
        console.log("Full API URL will be: /jobs/client/" + userId);

        // Fetch jobs posted by this client
        const jobsResponse = await jobAPI.getByClient(userId);
        console.log("=== ORDERS RESPONSE ===");
        console.log("Raw response:", jobsResponse);
        console.log("Response data:", jobsResponse?.data);

        const jobsData = jobsResponse?.data || [];
        const jobsList = Array.isArray(jobsData) ? jobsData : [];

        console.log("Jobs list processed:", jobsList);
        console.log("Number of jobs found:", jobsList.length);

        // Transform job data to orders format
        const ordersData = jobsList.map((job) => ({
          id: job._id || job.id,
          jobTitle: job.title,
          worker: job.assignedStudent?.firstName
            ? `${job.assignedStudent.firstName} ${job.assignedStudent.lastName || ""}`
            : "Unassigned",
          status:
            {
              open: "Open",
              "in-progress": "In Progress",
              completed: "Completed",
              cancelled: "Cancelled",
            }[job.status] || job.status,
          budget: job.budget,
          deadline: job.deadline,
          postedDate: job.createdAt,
          progress:
            job.status === "completed"
              ? 100
              : job.status === "in-progress"
                ? 65
                : job.status === "open"
                  ? 0
                  : 0,
        }));

        console.log("Transformed orders:", ordersData);
        console.log("=== END FETCHING ===");
        setOrders(ordersData);
      } catch (err) {
        console.error("=== FETCH ORDERS ERROR ===");
        console.error("Full error:", err);
        console.error("Error message:", err?.message);
        console.error("Error data:", err?.data);
        setError("Failed to load your orders");
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    if (!authLoading && user) {
      fetchOrders();
    }
  }, [user?._id, user?.id, authLoading]);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans mb-20">
      {/* Header */}
      <div className="bg-white px-5 py-4 flex items-center gap-4 border-b border-slate-100 sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 rounded-full hover:bg-slate-50 transition text-slate-700"
        >
          <ArrowLeftIcon />
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="text-[17px] font-black text-slate-900 truncate">
            My Orders
          </h1>
          <p className="text-xs font-bold text-slate-400 mt-0.5 truncate">
            Track your active jobs and completed work
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 max-w-2xl mx-auto w-full px-4 py-6">
        <div className="space-y-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              to={`/client-job-description`}
              state={{ order }}
              className="block bg-white rounded-3xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-1">
                    {order.jobTitle}
                  </h3>
                  {order.worker ? (
                    <p className="text-sm text-slate-600 font-medium">
                      Worker: {order.worker}
                    </p>
                  ) : (
                    <p className="text-sm text-slate-400 font-medium">
                      Awaiting student applications
                    </p>
                  )}
                </div>
                <span
                  className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap ${
                    order.status === "In Progress"
                      ? "bg-blue-100 text-blue-700"
                      : order.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              {/* Progress Bar */}
              {order.status !== "Completed" && (
                <div className="mb-4">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-bold text-slate-500">
                      Progress
                    </span>
                    <span className="text-xs font-bold text-slate-600">
                      {order.progress || 0}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${order.progress || 0}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                <div>
                  <p className="text-[11px] font-bold text-slate-500 uppercase">
                    Budget
                  </p>
                  <p className="text-lg font-black text-blue-600 mt-0.5">
                    ₦{order.budget}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold text-slate-500 uppercase">
                    {order.status === "Completed" ? "Completed" : "Deadline"}
                  </p>
                  <p className="text-sm font-bold text-slate-800 mt-0.5">
                    {formatDate(order.completedDate || order.deadline)}
                  </p>
                </div>
              </div>

              <div className="w-full text-center mt-4 py-3 bg-blue-600 text-white font-bold rounded-2xl transition-colors">
                View Details
              </div>
            </Link>
          ))}
        </div>

        {orders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500 font-medium">No orders yet</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ClientOrders;
