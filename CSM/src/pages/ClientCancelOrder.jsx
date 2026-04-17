import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// ─── Icons ─────────────────────────────────────────────────────────────────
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

const WarningIcon = () => (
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
      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
    />
  </svg>
);

const CheckCircleIcon = () => (
  <svg
    className="w-16 h-16 text-green-500 mb-4"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const TrashIcon = () => (
  <svg
    className="w-5 h-5 mr-2"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
    />
  </svg>
);

const DollarIcon = () => (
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
      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const CalendarIcon = () => (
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
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>
);

export default function ClientCancelOrder() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isCancelling, setIsCancelling] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [reason, setReason] = useState("");
  const [confirmChecked, setConfirmChecked] = useState(false);

  const { order } = location.state || {
    order: {
      id: "ORD-001",
      title: "Logo Design Project",
      student: "Alex Rivers",
      amount: "₦150.00",
      status: "In Progress",
      startDate: "Oct 15, 2023",
    },
  };

  const handleCancel = (e) => {
    e.preventDefault();
    if (!reason.trim() || !confirmChecked) return;

    setIsCancelling(true);
    setTimeout(() => {
      setIsCancelling(false);
      setIsSuccess(true);
      setTimeout(() => {
        navigate("/client-orders");
      }, 2500);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#F8F9FB] flex flex-col items-center justify-center px-6 font-sans">
        <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.1)] border border-slate-100 text-center max-w-sm w-full animate-fade-in-up">
          <div className="flex justify-center">
            <CheckCircleIcon />
          </div>
          <h2 className="text-[22px] font-black text-[#111827] mb-2">
            Order Cancelled
          </h2>
          <p className="text-slate-500 font-medium text-[14px] leading-relaxed mb-6">
            Your order has been cancelled successfully. {order.student} has been
            notified.
          </p>
          <div className="bg-slate-50 rounded-xl p-4 mb-6">
            <p className="text-slate-600 font-medium text-[13px]">
              Refund Status
            </p>
            <p className="text-green-600 font-bold text-[14px] mt-1">
              {order.amount} will be refunded within 3-5 business days
            </p>
          </div>
          <button
            onClick={() => navigate("/client-orders")}
            className="w-full py-4 bg-[#1C4ED8] hover:bg-blue-700 text-white font-bold text-[15px] rounded-2xl shadow-[0_8px_20px_rgba(28,78,216,0.25)] transition-all"
          >
            Back to Orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans pb-[80px]">
      {/* ─── Header ─── */}
      <div className="bg-white px-5 py-5 flex items-center justify-between sticky top-0 z-10 shadow-sm border-b border-slate-100">
        <button
          onClick={() => navigate(-1)}
          className="p-1 -ml-1 text-slate-800"
        >
          <ArrowLeftIcon />
        </button>
        <h1 className="text-[17px] font-black text-slate-900 tracking-tight">
          Cancel Order
        </h1>
        <div className="w-9" />
      </div>

      <div className="flex-1 px-5 pt-6 max-w-md mx-auto w-full">
        {/* Warning Banner */}
        <div className="bg-red-50 border border-red-100 rounded-2xl p-5 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <WarningIcon />
            </div>
            <div>
              <h2 className="text-[16px] font-black text-red-700 mb-1">
                Cancel Order?
              </h2>
              <p className="text-[13px] font-medium text-red-600 leading-relaxed">
                This action cannot be undone. The student will be notified
                immediately.
              </p>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 mb-6">
          <h3 className="text-[12px] font-black tracking-widest text-slate-400 uppercase mb-4">
            Order Summary
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[14px] font-medium text-slate-500">
                Order ID
              </span>
              <span className="text-[14px] font-bold text-slate-800">
                #{order.id}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[14px] font-medium text-slate-500">
                Service
              </span>
              <span className="text-[14px] font-bold text-slate-800 text-right max-w-[150px]">
                {order.title}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[14px] font-medium text-slate-500">
                Student
              </span>
              <span className="text-[14px] font-bold text-slate-800">
                {order.student}
              </span>
            </div>
            <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <DollarIcon />
                <span className="text-[14px] font-medium text-slate-500">
                  Amount
                </span>
              </div>
              <span className="text-[18px] font-black text-[#1C4ED8]">
                {order.amount}
              </span>
            </div>
          </div>
        </div>

        {/* Cancellation Form */}
        <form onSubmit={handleCancel}>
          <h3 className="text-[14px] font-black text-[#111827] mb-3">
            Why are you cancelling?
          </h3>
          <div className="space-y-3 mb-6">
            {[
              "Found another provider",
              "No longer needed",
              "Project requirements changed",
              "Student unresponsive",
              "Other reason",
            ].map((option) => (
              <label
                key={option}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  reason === option
                    ? "border-blue-600 bg-blue-50"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <input
                  type="radio"
                  name="reason"
                  value={option}
                  checked={reason === option}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-5 h-5 text-blue-600 border-slate-300 focus:ring-blue-500"
                />
                <span
                  className={`text-[14px] font-bold ${reason === option ? "text-blue-700" : "text-slate-700"}`}
                >
                  {option}
                </span>
              </label>
            ))}
          </div>

          {/* Additional Details */}
          {reason === "Other reason" && (
            <div className="mb-6">
              <label className="block text-[13px] font-bold text-slate-700 mb-2">
                Please specify
              </label>
              <textarea
                rows={3}
                placeholder="Provide more details..."
                className="w-full bg-white border border-slate-200 rounded-2xl p-4 text-[14px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all resize-none"
              />
            </div>
          )}

          {/* Confirmation Checkbox */}
          <label className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl mb-6 cursor-pointer">
            <input
              type="checkbox"
              checked={confirmChecked}
              onChange={(e) => setConfirmChecked(e.target.checked)}
              className="w-5 h-5 mt-0.5 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
            />
            <span className="text-[13px] font-medium text-slate-600 leading-relaxed">
              I understand that cancelling this order will notify the student
              and may affect my account standing. I confirm I want to proceed.
            </span>
          </label>

          {/* Cancel Button */}
          <button
            type="submit"
            disabled={isCancelling || !reason || !confirmChecked}
            className={`w-full py-4.5 font-bold text-[15px] rounded-[20px] shadow-lg flex items-center justify-center transition-all group active:scale-[0.98] ${
              isCancelling || !reason || !confirmChecked
                ? "bg-slate-300 text-white cursor-not-allowed shadow-none"
                : "bg-red-600 hover:bg-red-700 text-white shadow-red-200"
            }`}
          >
            {isCancelling ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 text-white mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Cancelling Order...
              </>
            ) : (
              <>
                <TrashIcon />
                Confirm Cancellation
              </>
            )}
          </button>

          {/* Keep Order Button */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-full py-4 mt-3 bg-white border-2 border-slate-200 text-slate-700 font-bold text-[15px] rounded-[20px] hover:bg-slate-50 transition-all"
          >
            Keep Order
          </button>
        </form>

        {/* Refund Info */}
        <div className="mt-6 bg-blue-50 rounded-xl p-4 flex gap-3 items-start">
          <svg
            className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <div>
            <p className="text-[12px] font-bold text-blue-700 mb-1">
              Refund Policy
            </p>
            <p className="text-[12px] font-medium text-blue-600 leading-relaxed">
              Full refund will be processed within 3-5 business days. If work
              has already started, a partial refund may apply based on progress.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
