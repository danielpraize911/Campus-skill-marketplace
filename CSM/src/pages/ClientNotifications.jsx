import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const ArrowLeftIcon = () => (
  <svg
    className="w-5 h-5 text-slate-700"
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

const BellIcon = () => (
  <svg
    className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500 hover:text-gray-700 cursor-pointer transition-colors"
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

const NOTIFICATIONS = [
  {
    id: 1,
    type: "application",
    title: "New Job Application",
    time: "2m ago",
    body: "Alex Rivers has applied to your",
    highlight: "Logo Design",
    body2: "job posting.",
    hasActions: true,
    bgColor: "bg-blue-100",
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
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
  {
    id: 2,
    type: "message",
    title: "New Message",
    time: "15m ago",
    avatar: "https://i.pravatar.cc/150?img=12",
    body: "Sarah: Hi, I'm interested in the web dev...",
    hasActions: false,
    isOnline: true,
  },
  {
    id: 3,
    type: "payment",
    title: "Payment Sent",
    time: "1h ago",
    body: "You paid",
    highlight: "₦250.00",
    highlightColor: "text-red-600",
    body2: 'to Marcus Wright for "Content Writing".',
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
    title: "Project Milestone Due",
    time: "3h ago",
    body: 'The first draft for "App UI Design" is due in',
    highlight: "24 hours",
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
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
];

function ClientNotifications() {
  const [dismissed, setDismissed] = useState([]);
  const navigate = useNavigate();

  const visible = NOTIFICATIONS.filter((n) => !dismissed.includes(n.id));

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
        <h1 className="text-base sm:text-[17px] font-extrabold text-slate-900 tracking-tight absolute left-1/2 -translate-x-1/2">
          Notifications
        </h1>
        <div className="flex items-center gap-2 sm:gap-3">
          {visible.length > 0 && (
            <button
              onClick={() => setDismissed(NOTIFICATIONS.map((n) => n.id))}
              className="text-[11px] sm:text-[12px] font-bold text-blue-600 hover:text-blue-700 whitespace-nowrap"
            >
              Clear all
            </button>
          )}
          <Link to="/client-profile">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden bg-orange-200 border-2 border-white shadow-sm">
              <span className="w-full h-full flex items-center justify-center text-orange-800 font-bold text-xs sm:text-sm">
                SJ
              </span>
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
            let destination = "#";
            if (n.type === "message") destination = "/client-messages";
            else if (n.type === "payment")
              destination = "/client-payment-history";
            else if (n.type === "application" || n.type === "deadline")
              destination = "/client-orders";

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
                      onClick={(e) => e.preventDefault()}
                      className="flex-1 text-center py-2.5 bg-blue-600 text-white font-bold text-[13px] rounded-xl hover:bg-blue-700 transition-colors active:scale-95"
                    >
                      View Application
                    </button>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        setDismissed((prev) => [...prev, n.id]);
                      }}
                      className="flex-1 py-2.5 bg-slate-100 text-slate-600 font-bold text-[13px] rounded-xl hover:bg-slate-200 transition-colors active:scale-95"
                    >
                      Dismiss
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
          to="/client-dashboard"
          className="flex flex-col items-center p-1.5 group"
        >
          <HomeOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Home
          </span>
        </Link>
        <Link
          to="/client-search"
          className="flex flex-col items-center p-1.5 group"
        >
          <SearchOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Search
          </span>
        </Link>
        <Link
          to="/client-messages"
          className="flex flex-col items-center p-1.5 group"
        >
          <ChatOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Messages
          </span>
        </Link>
        <Link
          to="/client-profile"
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

export default ClientNotifications;
