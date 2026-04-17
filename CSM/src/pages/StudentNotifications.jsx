import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { messageAPI, jobAPI } from "../utils/api";

const ArrowLeftIcon = () => (
  <svg
    className="w-6 h-6"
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

const HomeOutline = () => (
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
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
    />
  </svg>
);
const BriefcaseOutline = () => (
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
const ChatBubbleIcon = () => (
  <svg
    className="w-6 h-6 text-white"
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

const NOTIFICATIONS = [
  {
    id: 1,
    type: "job",
    title: "New Job Request",
    time: "2m ago",
    body: "A client has requested your",
    highlight: "Graphic Design",
    body2: "services for a logo project.",
    hasActions: true,
    bgColor: "bg-blue-100",
    iconColor: "text-blue-600",
    icon: (
      <svg
        className="w-6 h-6 text-blue-600"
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
    ),
  },
  {
    id: 2,
    type: "message",
    title: "New Message",
    time: "2m ago",
    avatar: "https://i.pravatar.cc/150?img=47",
    body: "Alex: Hey, are you available for a tutor…",
    hasActions: false,
    isOnline: true,
  },
  {
    id: 3,
    type: "payment",
    title: "Payment Received",
    time: "2m ago",
    body: "You received",
    highlight: "₦45.00",
    highlightColor: "text-green-600",
    body2: 'for "Marketing Research Help".',
    hasActions: false,
    bgColor: "bg-green-100",
    icon: (
      <svg
        className="w-6 h-6 text-green-600"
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
    ),
  },
  {
    id: 4,
    type: "deadline",
    title: "Deadline Approaching",
    time: "2m ago",
    body: 'Submission for "UX Research Report" is due in',
    highlight: "4 hours",
    highlightColor: "text-orange-500",
    body2: ".",
    hasActions: false,
    bgColor: "bg-yellow-100",
    icon: (
      <svg
        className="w-6 h-6 text-yellow-600"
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
    ),
  },
];

function StudentNotifications() {
  const [dismissed, setDismissed] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        // Fetch messages
        const messagesRes = await messageAPI.getConversations?.();
        const messages = messagesRes?.data || [];

        // Fetch recent jobs
        const jobsRes = await jobAPI.getAll();
        const jobs = jobsRes?.data?.jobs?.slice(0, 3) || [];

        // Build notifications from real data
        const notifs = [
          ...jobs.map((job, idx) => ({
            id: idx + 1,
            type: "job",
            title: "New Job Available",
            time: new Date(job.createdAt).toLocaleDateString(),
            body: job.title,
            highlight: job.skills?.[0] || "skill",
            body2: `matching your profile`,
            hasActions: true,
            bgColor: "bg-blue-100",
            iconColor: "text-blue-600",
            icon: <JobIcon />,
          })),
          ...messages.slice(0, 2).map((msg, idx) => ({
            id: jobs.length + idx + 1,
            type: "message",
            title: "New Message",
            time: "Recently",
            avatar:
              msg.participantAvatar ||
              `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 100)}`,
            body:
              msg.lastMessage?.substring(0, 40) + "…" || "New message received",
            hasActions: false,
            isOnline: true,
          })),
        ];

        setNotifications(notifs);
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    };

    if (user) fetchNotifications();
  }, [user]);

  const visible = notifications.filter((n) => !dismissed.includes(n.id));

  return (
    <div className="min-h-screen bg-[#F0F4FA] font-sans flex flex-col pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-[#F0F4FA] z-10 px-5 pt-6 pb-4 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="p-1 -ml-1 text-slate-900"
        >
          <ArrowLeftIcon />
        </button>
        <h1 className="text-[17px] font-extrabold text-slate-900 tracking-tight absolute left-1/2 -translate-x-1/2">
          Notifications
        </h1>
        <div className="flex items-center gap-3">
          {visible.length > 0 && (
            <button
              onClick={() => setDismissed(NOTIFICATIONS.map((n) => n.id))}
              className="text-[12px] font-bold text-blue-600 hover:text-blue-700"
            >
              Clear all
            </button>
          )}
          <Link to="/student-profile">
            <div className="w-9 h-9 rounded-full overflow-hidden bg-slate-200 border-2 border-white shadow-sm">
              <img
                src="https://i.pravatar.cc/150?img=7"
                alt="profile"
                className="w-full h-full object-cover"
              />
            </div>
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto w-full px-4 py-3 space-y-4">
        {visible.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <svg
                className="w-9 h-9 text-slate-400"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </div>
            <p className="text-slate-700 font-bold text-lg">
              You're all caught up!
            </p>
            <p className="text-slate-400 text-sm mt-1">
              No new notifications right now.
            </p>
          </div>
        ) : (
          visible.map((n) => {
            // Determine link destination based on notification type
            let destination = "#";
            if (n.type === "message") destination = "/student-messages";
            else if (n.type === "payment")
              destination = "/student-payment-history";
            else if (n.type === "job" || n.type === "deadline")
              destination = "/student-jobs";

            return (
              <Link
                key={n.id}
                to={destination}
                className="bg-white rounded-3xl shadow-sm border border-slate-100 p-4 block hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {/* Top row */}
                <div className="flex items-start gap-4">
                  {/* Icon or Avatar */}
                  {n.avatar ? (
                    <div className="relative flex-shrink-0">
                      <div className="w-12 h-12 rounded-full overflow-hidden shadow-sm">
                        <img
                          src={n.avatar}
                          alt="avatar"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {n.isOnline && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                      )}
                    </div>
                  ) : (
                    <div
                      className={`w-12 h-12 rounded-2xl ${n.bgColor} flex items-center justify-center flex-shrink-0`}
                    >
                      {n.icon}
                    </div>
                  )}

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[15px] font-extrabold text-slate-900 leading-tight">
                        {n.title}
                      </p>
                      <span className="text-[11px] text-slate-400 font-medium whitespace-nowrap">
                        {n.time}
                      </span>
                    </div>
                    <p className="text-[13px] text-slate-600 font-medium mt-1 leading-snug">
                      {n.body}{" "}
                      {n.highlight && (
                        <span
                          className={`font-bold ${n.highlightColor || "text-blue-600"}`}
                        >
                          {n.highlight}
                        </span>
                      )}{" "}
                      {n.body2}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                {n.hasActions && (
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={(e) => e.preventDefault()} // Link to handles details in the parent
                      className="flex-1 text-center py-2.5 bg-blue-600 text-white font-bold text-[13px] rounded-xl hover:bg-blue-700 transition-colors active:scale-95"
                    >
                      View Details
                    </button>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        setDismissed((prev) => [...prev, n.id]);
                      }}
                      className="flex-1 py-2.5 bg-slate-100 text-slate-600 font-bold text-[13px] rounded-xl hover:bg-slate-200 transition-colors active:scale-95"
                    >
                      Decline
                    </button>
                  </div>
                )}
              </Link>
            );
          })
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 flex justify-around items-center px-2 py-2 pb-safe z-20">
        <Link
          to="/student-dashboard"
          className="flex flex-col items-center p-1.5 group"
        >
          <HomeOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Home
          </span>
        </Link>
        <Link
          to="/student-jobs"
          className="flex flex-col items-center p-1.5 group"
        >
          <BriefcaseOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Jobs
          </span>
        </Link>
        <Link
          to="/student-skills"
          className="flex flex-col items-center p-1.5 group"
        >
          <BrainOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Skills
          </span>
        </Link>
        <Link
          to="/student-profile"
          className="flex flex-col items-center p-1.5 group"
        >
          <UserOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Profile
          </span>
        </Link>
      </div>
    </div>
  );
}

export default StudentNotifications;
