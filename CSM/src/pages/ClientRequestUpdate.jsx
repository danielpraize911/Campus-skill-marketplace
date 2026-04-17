import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// ─── Icons ─────────────────────────────────────────────────────────────────
const ArrowLeftIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);

const EditIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);

const ClockIcon = () => (
  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg className="w-16 h-16 text-green-500 mb-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const SendArrowIcon = () => (
  <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

export default function ClientRequestUpdate() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [updateType, setUpdateType] = useState("deadline");
  const [description, setDescription] = useState("");

  const { order } = location.state || {
    order: {
      id: "ORD-001",
      title: "Logo Design Project",
      student: "Alex Rivers",
      currentDeadline: "Oct 30, 2023",
      status: "In Progress",
    },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        navigate("/client-orders");
      }, 2000);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#F8F9FB] flex flex-col items-center justify-center px-6 font-sans">
        <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.1)] border border-slate-100 text-center max-w-sm w-full animate-fade-in-up">
          <div className="flex justify-center">
            <CheckCircleIcon />
          </div>
          <h2 className="text-[22px] font-black text-[#111827] mb-2">Update Requested!</h2>
          <p className="text-slate-500 font-medium text-[14px] leading-relaxed mb-6">
            Your update request has been sent to {order.student}. They will be notified shortly.
          </p>
          <div className="bg-green-50 rounded-xl p-4 mb-6">
            <p className="text-green-700 font-bold text-[13px]">Request Type: {updateType === "deadline" ? "Deadline Extension" : updateType === "revision" ? "Revision Request" : "General Update"}</p>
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
        <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-slate-800">
          <ArrowLeftIcon />
        </button>
        <h1 className="text-[17px] font-black text-slate-900 tracking-tight">Request Update</h1>
        <div className="w-9" />
      </div>

      <div className="flex-1 px-5 pt-6 max-w-md mx-auto w-full">
        {/* Order Info Card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <EditIcon />
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-black tracking-widest text-slate-400 uppercase mb-1">Order #{order.id}</p>
              <h2 className="text-[16px] font-black text-[#111827] mb-1">{order.title}</h2>
              <p className="text-[13px] font-medium text-slate-500">with {order.student}</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2">
            <ClockIcon />
            <span className="text-[13px] font-medium text-slate-600">Current Deadline: {order.currentDeadline}</span>
          </div>
        </div>

        {/* Update Type Selection */}
        <h3 className="text-[14px] font-black text-[#111827] mb-3">What type of update?</h3>
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { id: "deadline", label: "Deadline", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
            { id: "revision", label: "Revision", icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" },
            { id: "general", label: "General", icon: "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" },
          ].map((type) => (
            <button
              key={type.id}
              onClick={() => setUpdateType(type.id)}
              className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                updateType === type.id
                  ? "border-blue-600 bg-blue-50"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <svg className={`w-6 h-6 ${updateType === type.id ? "text-blue-600" : "text-slate-400"}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d={type.icon} />
              </svg>
              <span className={`text-[12px] font-bold ${updateType === type.id ? "text-blue-700" : "text-slate-600"}`}>
                {type.label}
              </span>
            </button>
          ))}
        </div>

        {/* Description Form */}
        <form onSubmit={handleSubmit}>
          <h3 className="text-[14px] font-black text-[#111827] mb-3">Describe your request</h3>
          <div className="mb-6">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={
                updateType === "deadline"
                  ? "Please explain why you need an extension and propose a new deadline..."
                  : updateType === "revision"
                  ? "Describe what changes or revisions you need..."
                  : "Enter your message or request details..."
              }
              rows={5}
              className="w-full bg-white border border-slate-200 rounded-2xl p-4 text-[14px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || !description.trim()}
            className={`w-full py-4.5 font-bold text-[15px] rounded-[20px] shadow-lg flex items-center justify-center transition-all group active:scale-[0.98] ${
              isSubmitting || !description.trim()
                ? "bg-slate-300 text-white cursor-not-allowed shadow-none"
                : "bg-[#1C4ED8] hover:bg-blue-700 text-white shadow-blue-200"
            }`}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white mr-2" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Sending Request...
              </>
            ) : (
              <>
                Send Update Request
                <SendArrowIcon />
              </>
            )}
          </button>
        </form>

        {/* Info Notice */}
        <div className="mt-6 bg-amber-50 rounded-xl p-4 flex gap-3 items-start">
          <svg className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-[12px] font-medium text-amber-700 leading-relaxed">
            The student will be notified of your request. They can accept, decline, or propose alternatives. Be clear and specific about your needs.
          </p>
        </div>
      </div>
    </div>
  );
}
