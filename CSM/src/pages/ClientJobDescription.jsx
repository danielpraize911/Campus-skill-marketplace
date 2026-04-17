import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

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

const MessageIcon = () => (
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
      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
    />
  </svg>
);

const FileIcon = () => (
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
      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    />
  </svg>
);

function ClientJobDescription() {
  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state?.order || {
    jobTitle: "UI/UX Design for Student App",
    worker: "Alex Rivers",
    status: "In Progress",
    budget: "250",
    deadline: "2026-03-25",
    progress: 65,
    description:
      "Looking for a skilled UI/UX designer to create a modern, user-friendly interface for our student marketplace app. The design should be clean, intuitive, and mobile-responsive.",
    requirements: [
      "Design 10+ screens including login, dashboard, profile, and messaging",
      "Create a cohesive design system with colors, typography, and components",
      "Deliver Figma files with organized layers and components",
      "Provide design documentation and style guide",
    ],
  };

  const [milestones] = useState([
    {
      id: 1,
      title: "Project Kickoff & Requirements",
      status: "completed",
      date: "Mar 10, 2026",
    },
    {
      id: 2,
      title: "Wireframes & User Flow",
      status: "completed",
      date: "Mar 15, 2026",
    },
    {
      id: 3,
      title: "High-Fidelity Designs",
      status: "in-progress",
      date: "Mar 25, 2026",
    },
    {
      id: 4,
      title: "Final Delivery & Handoff",
      status: "pending",
      date: "Mar 30, 2026",
    },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700";
      case "in-progress":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-slate-100 text-slate-500";
    }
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
            Job Details
          </h1>
        </div>
        <Link
          to="/client-messages"
          className="p-2 rounded-full hover:bg-slate-50 transition text-blue-600"
        >
          <MessageIcon />
        </Link>
      </div>

      {/* Content */}
      <div className="flex-1 max-w-2xl mx-auto w-full px-4 py-6">
        {/* Status Banner */}
        <div
          className={`rounded-2xl p-4 mb-6 ${
            order.status === "Completed"
              ? "bg-green-50 border border-green-200"
              : order.status === "In Progress"
                ? "bg-blue-50 border border-blue-200"
                : "bg-amber-50 border border-amber-200"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase">
                Status
              </p>
              <p
                className={`text-lg font-black ${
                  order.status === "Completed"
                    ? "text-green-700"
                    : order.status === "In Progress"
                      ? "text-blue-700"
                      : "text-amber-700"
                }`}
              >
                {order.status}
              </p>
            </div>
            {order.status === "In Progress" && (
              <div className="text-right">
                <p className="text-xs font-bold text-slate-500 uppercase">
                  Progress
                </p>
                <p className="text-lg font-black text-blue-700">
                  {order.progress}%
                </p>
              </div>
            )}
          </div>
          {order.status === "In Progress" && (
            <div className="w-full bg-white rounded-full h-2 mt-3">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${order.progress}%` }}
              />
            </div>
          )}
        </div>

        {/* Job Title */}
        <div className="bg-white rounded-3xl border border-slate-100 p-5 mb-4">
          <h2 className="text-xl font-black text-slate-900 mb-2">
            {order.jobTitle}
          </h2>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
              <span className="text-blue-600 font-bold text-sm">
                {order.worker?.charAt(0) || "S"}
              </span>
            </div>
            <span className="font-medium">{order.worker || "Student"}</span>
          </div>
        </div>

        {/* Budget & Deadline */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-white rounded-2xl border border-slate-100 p-4">
            <p className="text-xs font-bold text-slate-500 uppercase">Budget</p>
            <p className="text-2xl font-black text-blue-600 mt-1">
              ₦{order.budget}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 p-4">
            <p className="text-xs font-bold text-slate-500 uppercase">
              {order.status === "Completed" ? "Completed" : "Deadline"}
            </p>
            <p className="text-lg font-black text-slate-900 mt-1">
              {order.completedDate || order.deadline}
            </p>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white rounded-3xl border border-slate-100 p-5 mb-4">
          <h3 className="text-lg font-extrabold text-slate-900 mb-3">
            Description
          </h3>
          <p className="text-slate-600 leading-relaxed">{order.description}</p>
        </div>

        {/* Requirements */}
        <div className="bg-white rounded-3xl border border-slate-100 p-5 mb-4">
          <h3 className="text-lg font-extrabold text-slate-900 mb-3">
            Requirements
          </h3>
          <ul className="space-y-2">
            {order.requirements?.map((req, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-slate-600">{req}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Milestones */}
        <div className="bg-white rounded-3xl border border-slate-100 p-5 mb-4">
          <h3 className="text-lg font-extrabold text-slate-900 mb-4">
            Milestones
          </h3>
          <div className="space-y-3">
            {milestones.map((milestone) => (
              <div key={milestone.id} className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    milestone.status === "completed"
                      ? "bg-green-100 text-green-600"
                      : milestone.status === "in-progress"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {milestone.status === "completed" ? (
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    <span className="text-xs font-bold">{milestone.id}</span>
                  )}
                </div>
                <div className="flex-1">
                  <p
                    className={`font-bold ${
                      milestone.status === "pending"
                        ? "text-slate-400"
                        : "text-slate-900"
                    }`}
                  >
                    {milestone.title}
                  </p>
                  <p className="text-xs text-slate-500">{milestone.date}</p>
                </div>
                <span
                  className={`text-xs font-bold px-2 py-1 rounded-full ${getStatusColor(milestone.status)}`}
                >
                  {milestone.status === "in-progress"
                    ? "In Progress"
                    : milestone.status === "completed"
                      ? "Done"
                      : "Pending"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Attachments - Student Submitted Work */}
        {order.submittedWork && (
          <div className="bg-white rounded-3xl border border-slate-100 p-5 mb-4">
            <h3 className="text-lg font-extrabold text-slate-900 mb-3">
              Submitted Work
            </h3>
            <div className="space-y-3">
              {order.submittedWork.attachments?.map((attachment, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl"
                >
                  <FileIcon />
                  <div className="flex-1">
                    <p className="font-bold text-slate-900 text-sm">
                      {attachment.name}
                    </p>
                    <p className="text-xs text-slate-500">{attachment.size}</p>
                  </div>
                  <button className="text-blue-600 font-bold text-sm">
                    View
                  </button>
                </div>
              ))}
              {order.submittedWork.message && (
                <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <p className="text-sm font-bold text-blue-900 mb-2">
                    Message from {order.worker}:
                  </p>
                  <p className="text-sm text-blue-700">
                    {order.submittedWork.message}
                  </p>
                  <p className="text-xs text-blue-500 mt-2">
                    Submitted on{" "}
                    {new Date(
                      order.submittedWork.submittedDate,
                    ).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Payment Section - Show if work submitted but not paid */}
        {order.submittedWork &&
          !order.paymentStatus &&
          order.status === "Completed" && (
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-5 mb-4 text-white shadow-lg shadow-blue-200">
              <h3 className="text-lg font-extrabold mb-2">Ready for Payment</h3>
              <p className="text-blue-100 text-sm mb-4">
                The work has been completed and submitted. Please review the
                delivered work and proceed with payment.
              </p>
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-blue-400">
                <span className="text-blue-100 font-medium">Amount Due</span>
                <span className="text-3xl font-black">₦{order.budget}</span>
              </div>
              <Link
                to="/client-payment-init"
                state={{ job: { ...order, price: order.budget } }}
                className="block w-full py-4 bg-white text-blue-600 font-bold rounded-2xl hover:bg-blue-50 transition-colors text-center shadow-md"
              >
                Pay Now (${order.budget})
              </Link>
            </div>
          )}

        {/* Show payment status if already paid */}
        {order.paymentStatus === "paid" && (
          <div className="bg-green-50 rounded-3xl border border-green-200 p-5 mb-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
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
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-extrabold text-green-900">
                Payment Completed
              </h3>
            </div>
            <p className="text-sm text-green-700 mb-2">
              You have successfully paid ₦{order.budget} via{" "}
              {order.paymentMethod === "p2p" ? "P2P Transfer" : "Bank Transfer"}
            </p>
            <p className="text-xs text-green-600">
              Paid on{" "}
              {new Date(order.paymentDate).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          {order.paymentStatus === "paid" ||
          order.paymentStatus === "confirmed" ? (
            // Show review button only after payment
            <Link
              to="/client-review"
              state={{ job: order, paymentConfirmed: true }}
              className="block w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-colors text-center"
            >
              Leave a Review
            </Link>
          ) : order.status === "Completed" && !order.submittedWork ? (
            // Waiting for student to submit work
            <div className="w-full py-4 bg-slate-100 text-slate-500 font-bold rounded-2xl text-center">
              Awaiting Work Submission
            </div>
          ) : order.status === "Completed" &&
            order.submittedWork &&
            !order.paymentStatus ? (
            // Work submitted, waiting for payment
            <>
              <Link
                to="/client-payment-init"
                state={{ job: { ...order, price: order.budget } }}
                className="block w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-colors text-center"
              >
                Pay Now (${order.budget})
              </Link>
              <button
                onClick={() => navigate(-1)}
                className="block w-full py-4 bg-white border-2 border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-2xl transition-colors text-center"
              >
                Review Later
              </button>
            </>
          ) : (
            // Job in progress
            <>
              <Link
                to="/client-request-update"
                state={{ order }}
                className="block w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-colors text-center"
              >
                Request Update
              </Link>
              <Link
                to="/client-cancel-order"
                state={{ order }}
                className="block w-full py-4 bg-white border-2 border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-2xl transition-colors text-center"
              >
                Cancel Order
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default ClientJobDescription;
