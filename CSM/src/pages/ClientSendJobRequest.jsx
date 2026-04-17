import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// Icons
const ArrowLeftIcon = () => (
  <svg
    className="w-6 h-6 text-slate-800"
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

const UploadIcon = () => (
  <svg
    className="w-8 h-8 text-slate-400"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
    />
  </svg>
);

const SendIcon = () => (
  <svg
    className="w-5 h-5 text-white"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
    />
  </svg>
);

const StarIcon = ({ filled = true }) => (
  <svg
    className={`w-4 h-4 ${filled ? "text-yellow-400" : "text-slate-300"}`}
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

function ClientSendJobRequest() {
  const navigate = useNavigate();
  const location = useLocation();
  const skill = location.state?.skill || {
    title: "UI/UX Designer",
    student: "Alex Rivera",
    price: "₦25/hr",
    rating: 4.9,
    reviews: 124,
    avatar: "https://i.pravatar.cc/150?img=11",
  };

  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({
    details: "",
    budget: "",
    deadline: "",
  });

  const handleSendRequest = (e) => {
    e.preventDefault();

    if (!formData.details.trim() || !formData.budget || !formData.deadline) {
      alert("Please fill in all required fields");
      return;
    }

    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      // Store the new order in localStorage
      const newOrder = {
        id: Date.now(),
        student: skill.student,
        studentAvatar: skill.avatar,
        title: `Job Request to ${skill.student}`,
        budget: "₦" + formData.budget,
        deadline: formData.deadline,
        status: "Pending",
        description: formData.details,
        createdAt: new Date().toISOString(),
      };

      const existingOrders = JSON.parse(
        localStorage.getItem("csm_client_orders") || "[]",
      );
      localStorage.setItem(
        "csm_client_orders",
        JSON.stringify([newOrder, ...existingOrders]),
      );

      navigate("/client-orders");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center justify-between border-b border-slate-100 sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 hover:bg-slate-50 rounded-full transition-colors"
        >
          <ArrowLeftIcon />
        </button>
        <h1 className="text-lg font-bold text-slate-900">Send Job Request</h1>
        <div className="w-10"></div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-8">
        {/* Student Card */}
        <div className="bg-white px-5 py-5 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-slate-100">
              <img
                src={skill.avatar}
                alt={skill.student}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-slate-900">
                {skill.student}
              </h2>
              <p className="text-blue-600 font-bold text-sm">{skill.title}</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} filled={i < Math.floor(skill.rating)} />
                  ))}
                </div>
                <span className="text-sm font-bold text-slate-700">
                  {skill.rating}
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-sm font-bold text-slate-900">
                  {skill.price}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSendRequest} className="px-5 py-6 space-y-6">
          {/* Request Details */}
          <div>
            <label className="block text-[14px] font-bold text-slate-800 mb-2">
              Request Details
            </label>
            <textarea
              rows={5}
              placeholder={`Explain the project scope, specific deliverables, and any relevant details for ${skill.student.split(" ")[0]}...`}
              value={formData.details}
              onChange={(e) =>
                setFormData({ ...formData, details: e.target.value })
              }
              className="w-full bg-white border border-slate-200 px-4 py-4 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all resize-none leading-relaxed"
            ></textarea>
          </div>

          {/* Budget Range */}
          <div>
            <label className="block text-[14px] font-bold text-slate-800 mb-2">
              Budget Range
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-lg">
                ₦
              </span>
              <input
                type="number"
                placeholder="e.g. 50"
                value={formData.budget}
                onChange={(e) =>
                  setFormData({ ...formData, budget: e.target.value })
                }
                className="w-full bg-white border border-slate-200 pl-10 pr-4 py-4 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all"
              />
            </div>
          </div>

          {/* Deadline */}
          <div>
            <label className="block text-[14px] font-bold text-slate-800 mb-2">
              Deadline
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2">
                <CalendarIcon />
              </span>
              <input
                type="date"
                value={formData.deadline}
                onChange={(e) =>
                  setFormData({ ...formData, deadline: e.target.value })
                }
                className="w-full bg-white border border-slate-200 pl-12 pr-4 py-4 rounded-2xl text-[15px] font-medium text-slate-800 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all"
                min={new Date().toISOString().split("T")[0]}
              />
            </div>
          </div>

          {/* Attachments */}
          <div>
            <label className="block text-[14px] font-bold text-slate-800 mb-2">
              Attachments (Optional)
            </label>
            <button
              type="button"
              onClick={() => alert("File upload coming soon!")}
              className="w-full border-2 border-dashed border-slate-300 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 hover:bg-slate-50 transition-colors"
            >
              <UploadIcon />
              <p className="text-sm text-slate-500 font-medium">
                Upload project brief or assets (max 25MB)
              </p>
            </button>
          </div>

          {/* Send Request Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={isSending}
              className="w-full bg-blue-600 text-white font-bold text-[16px] py-4 rounded-2xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-75"
            >
              {isSending ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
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
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  Send Request
                  <SendIcon />
                </>
              )}
            </button>
          </div>

          {/* Terms Notice */}
          <p className="text-center text-xs text-slate-500 font-medium leading-relaxed px-4">
            By sending this request, you agree to the Campus Marketplace{" "}
            <button className="text-blue-600 font-bold underline">
              Terms of Service
            </button>
            . The provider will be notified immediately.
          </p>
        </form>
      </div>
    </div>
  );
}

export default ClientSendJobRequest;
