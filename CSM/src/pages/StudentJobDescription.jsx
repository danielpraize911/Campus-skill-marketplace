import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

// Icons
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

const CheckIcon = () => (
  <svg
    className="w-5 h-5 mr-2"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const SendIcon = () => (
  <svg
    className="w-5 h-5 text-white transform -rotate-45"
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

const PaperClipIcon = () => (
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
      d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
    />
  </svg>
);

const CalendarIcon = () => (
  <svg
    className="w-4 h-4 text-slate-400"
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

const CashIcon = () => (
  <svg
    className="w-4 h-4 text-slate-400"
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

const TagIcon = () => (
  <svg
    className="w-4 h-4 text-slate-400"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
    />
  </svg>
);

const WalletIcon = () => (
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
      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V5a3 3 0 00-3-3H6a3 3 0 00-3 3v11a3 3 0 003 3z"
    />
  </svg>
);

const BankIcon = () => (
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
      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
    />
  </svg>
);

const SAMPLE_JOB_MESSAGES = [
  {
    id: 1,
    sender: "student",
    name: "You",
    text: "Hi! I'm very interested in this project. I have extensive experience with logo design and can deliver high-quality results. Let me know if you'd like to move forward!",
    time: "9:15 AM",
  },
  {
    id: 2,
    sender: "client",
    name: "Client",
    text: "Great! I've reviewed your portfolio and I'm impressed. I'd like to accept your proposal and get started.",
    time: "10:30 AM",
  },
  {
    id: 3,
    sender: "student",
    name: "You",
    text: "Thank you! I'm excited to work on this. I'll get started right away and send you the first draft by tomorrow.",
    time: "10:45 AM",
  },
];

function StudentJobDescription() {
  const location = useLocation();
  const navigate = useNavigate();
  const req = location.state?.request;

  const [messages, setMessages] = useState(SAMPLE_JOB_MESSAGES);
  const [inputMsg, setInputMsg] = useState("");
  const [isCompleting, setIsCompleting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isDelivering, setIsDelivering] = useState(false);
  const [jobStatus, setJobStatus] = useState(req?.status || "Accepted");
  const [paymentMade, setPaymentMade] = useState(
    location.state?.paymentMade || false,
  );
  const [deliveryDate, setDeliveryDate] = useState(req?.deliveryDate || "");
  const [deliveryTime, setDeliveryTime] = useState(req?.deliveryTime || "");

  // Work submission state
  const [attachments, setAttachments] = useState([]);
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Read payment status and role from navigation state
  const isPaid = location.state?.isPaid || false;
  const role = req?.role || "seller";

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Fallback job data if navigated directly without state
  const job = req || {
    id: "demo",
    title: "Logo Design for Tech Startup",
    client: "TechCorp Inc.",
    avatar: "https://i.pravatar.cc/150?img=12",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    category: "Design & Creative",
    price: "₦120",
    description:
      "We need a modern, minimalist logo that represents our cutting-edge AI startup. The design should be versatile — working on web, print, and merchandise. We have a rough concept and brand style guide for you to work from.",
    deadline: "March 20, 2026",
    deliverables: [
      "Primary logo (SVG & PNG)",
      "Dark & light logo variants",
      "Brand color palette",
      "Icon-only version for favicons",
    ],
    requirements: [
      "Experience with vector design tools (Figma or Illustrator)",
      "Portfolio of 2+ logo projects",
      "Able to revise up to 3 rounds",
      "Deliver in 1 week",
    ],
    status: "Accepted",
  };

  const handleSend = (e) => {
    e?.preventDefault();
    if (!inputMsg.trim()) return;
    const newMsg = {
      id: Date.now(),
      sender: "student",
      name: "You",
      text: inputMsg,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputMsg("");

    // Simulate client response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "client",
          name: "Client",
          text: "Got it! Thanks for the update.",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    }, 1200);
  };

  const handleMarkComplete = () => {
    setIsCompleting(true);
    setTimeout(() => {
      const updatedJob = { ...job, status: "Completed" };

      // If the user is the buyer, they approve and are sent to pay.
      if (role === "buyer") {
        navigate("/student-payment-init", {
          state: {
            job: updatedJob,
            fromJobDescription: true,
            jobId: job.id,
          },
        });
      } else {
        // If the user is the seller, they are just marking it complete.
        setIsCompleting(false);
        setIsCompleted(true);
        setJobStatus("Completed");
        navigate(location.pathname, {
          replace: true,
          state: { ...location.state, request: updatedJob },
        });
      }
    }, 1500);
  };

  const handleDeliverWork = () => {
    if (!deliveryDate || !deliveryTime) {
      alert("Please set your delivery date and time before delivering.");
      return;
    }
    setIsDelivering(true);
    setTimeout(() => {
      setIsDelivering(false);
      // Update job status to Delivered
      setJobStatus("Delivered");
      // Store delivery info in job
      job.deliveryDate = deliveryDate;
      job.deliveryTime = deliveryTime;
    }, 1500);
  };

  const handleMakePayment = () => {
    // Navigate to payment screen with current job state
    navigate("/student-payment-init", {
      state: {
        job: { ...job, status: jobStatus },
        fromJobDescription: true,
        jobId: job.id,
      },
    });
  };

  // Handle file selection
  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const newAttachments = files.map((file) => ({
      name: file.name,
      size: formatFileSize(file.size),
      type: file.type,
      file: file,
      url: URL.createObjectURL(file),
    }));

    setAttachments((prev) => [...prev, ...newAttachments]);
  };

  // Remove attachment
  const removeAttachment = (index) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  // Submit work with attachments
  const handleSubmitWork = () => {
    if (attachments.length === 0) {
      alert("Please attach at least one file before submitting");
      return;
    }

    setIsSubmitting(true);

    // Prepare submission data
    const submissionData = {
      attachments: attachments.map((att) => ({
        name: att.name,
        size: att.size,
        type: att.type,
      })),
      message: submissionMessage,
      submittedDate: new Date().toISOString(),
    };

    // Save to localStorage
    setTimeout(() => {
      const existingJobs = JSON.parse(
        localStorage.getItem("csm_client_orders") || "[]",
      );
      const updatedJobs = existingJobs.map((j) =>
        j.id === job.id
          ? {
              ...j,
              status: "Completed",
              submittedWork: submissionData,
              deliveryDate: deliveryDate,
              deliveryTime: deliveryTime,
            }
          : j,
      );
      localStorage.setItem("csm_client_orders", JSON.stringify(updatedJobs));

      setIsSubmitting(false);
      setShowSubmitModal(false);

      // Update local state
      setJobStatus("Delivered");

      // Show success message
      alert("✅ Work submitted successfully! The client will be notified.");
    }, 1500);
  };

  // Check if coming back from payment screen
  useEffect(() => {
    if (location.state?.paymentMade) {
      setPaymentMade(true);
    }
  }, [location.state]);

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans">
      {/* ─── Header ─── */}
      <div className="bg-white px-5 py-4 flex items-center gap-4 border-b border-slate-100 sticky top-0 z-10 shadow-sm">
        <button
          onClick={() =>
            isCompleted
              ? navigate("/student-jobs", { state: { completedId: job.id } })
              : navigate(-1)
          }
          className="p-2 -ml-2 rounded-full hover:bg-slate-50 transition text-slate-700"
        >
          <ArrowLeftIcon />
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="text-[17px] font-black text-slate-900 truncate">
            {job.title}
          </h1>
          <p className="text-xs font-bold text-slate-400 mt-0.5 truncate">
            Client: {job.client}
          </p>
        </div>
        <span
          className={`text-[11px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wide flex-shrink-0 ${
            jobStatus === "Completed"
              ? "bg-green-100 text-green-700"
              : jobStatus === "Delivered"
                ? "bg-purple-100 text-purple-700"
                : jobStatus === "Pending"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-blue-100 text-blue-700"
          }`}
        >
          {jobStatus}
        </span>
      </div>

      {/* ─── Scrollable Body ─── */}
      <div className="flex-1 overflow-y-auto pb-40">
        {/* Cover Image */}
        <div className="relative h-48 w-full bg-slate-200">
          <img
            src={job.image}
            alt={job.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
            <span className="bg-white/20 backdrop-blur-sm text-white text-[11px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-widest border border-white/30">
              {job.category}
            </span>
            <span className="bg-white text-blue-700 text-sm font-extrabold px-4 py-1.5 rounded-full shadow-lg">
              {job.price}
            </span>
          </div>
        </div>

        <div className="px-5 pt-6 space-y-6">
          {/* Client Info */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full overflow-hidden flex-shrink-0 border-2 border-white shadow-sm">
              <img
                src={job.avatar}
                alt="Client"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-[15px] font-extrabold text-slate-900">
                {job.client}
              </p>
              <p className="text-xs font-medium text-slate-400">Job Client</p>
            </div>
          </div>

          {/* Meta Row */}
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 bg-white border border-slate-100 rounded-xl px-3 py-2 shadow-sm">
              <CashIcon />
              <span className="text-sm font-bold text-slate-700">
                {job.price}
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-slate-100 rounded-xl px-3 py-2 shadow-sm">
              <CalendarIcon />
              <span className="text-sm font-bold text-slate-700">
                Due: {job.deadline || "Mar 20, 2026"}
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-slate-100 rounded-xl px-3 py-2 shadow-sm">
              <TagIcon />
              <span className="text-sm font-bold text-slate-700">
                {job.category}
              </span>
            </div>
          </div>

          {/* Delivery Date & Time Section - Only for sellers when job is Accepted */}
          {jobStatus === "Accepted" && role === "seller" && (
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5">
              <h2 className="text-[13px] font-extrabold text-slate-700 uppercase tracking-widest mb-4">
                📅 Set Your Delivery Schedule
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">
                    Estimated Delivery Date
                  </label>
                  <input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full px-3 py-2.5 border border-blue-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white text-slate-800 text-sm font-medium"
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">
                    Estimated Delivery Time
                  </label>
                  <input
                    type="time"
                    value={deliveryTime}
                    onChange={(e) => setDeliveryTime(e.target.value)}
                    className="w-full px-3 py-2.5 border border-blue-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white text-slate-800 text-sm font-medium"
                  />
                </div>
                {deliveryDate && deliveryTime && (
                  <div className="bg-white border border-green-200 rounded-lg p-3 mt-3">
                    <p className="text-xs font-bold text-green-700">
                      ✓ You'll deliver on{" "}
                      {new Date(deliveryDate).toLocaleDateString()} at{" "}
                      {deliveryTime}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Show confirmed delivery time for other views */}
          {deliveryDate &&
            deliveryTime &&
            (jobStatus === "Delivered" || jobStatus === "Completed") && (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-4 flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg
                    className="w-3 h-3 text-white"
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
                </div>
                <div>
                  <p className="text-xs font-bold text-green-700">
                    Delivery Scheduled
                  </p>
                  <p className="text-sm font-bold text-green-900 mt-1">
                    {new Date(deliveryDate).toLocaleDateString()} at{" "}
                    {deliveryTime}
                  </p>
                </div>
              </div>
            )}

          {/* Description */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
            <h2 className="text-[13px] font-extrabold text-slate-400 uppercase tracking-widest mb-3">
              Job Description
            </h2>
            <p className="text-[15px] font-medium text-slate-700 leading-relaxed">
              {job.description}
            </p>
          </div>

          {/* Deliverables */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
            <h2 className="text-[13px] font-extrabold text-slate-400 uppercase tracking-widest mb-3">
              Deliverables
            </h2>
            <ul className="space-y-2.5">
              {(
                job.deliverables || [
                  "Final design files (SVG, PNG)",
                  "Source files",
                  "3 rounds of revisions",
                ]
              ).map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-3 h-3 text-blue-600"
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
                  </span>
                  <span className="text-[14px] font-medium text-slate-700">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Requirements */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
            <h2 className="text-[13px] font-extrabold text-slate-400 uppercase tracking-widest mb-3">
              Requirements
            </h2>
            <ul className="space-y-2.5">
              {(
                job.requirements || [
                  "Portfolio of relevant work",
                  "Experience with design tools",
                  "Strong attention to detail",
                ]
              ).map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0 mt-2" />
                  <span className="text-[14px] font-medium text-slate-700">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* ─── Messages Section ─── */}
          <div>
            <h2 className="text-[13px] font-extrabold text-slate-400 uppercase tracking-widest mb-4">
              Messages
            </h2>
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col gap-1 ${msg.sender === "student" ? "items-end" : "items-start"}`}
                >
                  <span className="text-[11px] font-extrabold text-slate-400 px-1">
                    {msg.name} · {msg.time}
                  </span>
                  <div
                    className={`max-w-[85%] px-4 py-3 rounded-[18px] text-[14px] font-medium leading-relaxed shadow-sm ${
                      msg.sender === "student"
                        ? "bg-[#1C4ED8] text-white rounded-br-sm"
                        : "bg-white text-slate-800 rounded-bl-sm border border-slate-100"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>
        </div>
      </div>

      {/* ─── Sticky Footer ─── */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-4 py-3 space-y-3 shadow-lg">
        {/* Message Input */}
        <div className="flex items-center gap-2 bg-[#F1F5F9] rounded-full px-4 py-2 border border-slate-200 focus-within:border-blue-300 focus-within:bg-white transition-all">
          <button className="text-slate-400 hover:text-slate-600 transition">
            <PaperClipIcon />
          </button>
          <form
            onSubmit={handleSend}
            className="flex-1 flex items-center gap-2 relative"
          >
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              placeholder="Send a message..."
              className="flex-1 bg-transparent border-none focus:outline-none text-[14px] font-medium text-slate-800 placeholder:text-slate-400 py-1"
            />
            <button
              type="submit"
              disabled={!inputMsg.trim()}
              className="w-9 h-9 bg-[#1C4ED8] text-white rounded-full flex items-center justify-center shadow-md disabled:opacity-40 active:scale-90 transition-all flex-shrink-0"
            >
              <SendIcon />
            </button>
          </form>
        </div>

        {/* Action Buttons - dynamic based on status and role */}

        {/* BUYER VIEW: Accepted and Unpaid */}
        {job.status === "Accepted" && role === "buyer" && !isPaid && (
          <div className="flex gap-2">
            <button
              onClick={() =>
                navigate("/student-payment-init", { state: { job } })
              }
              className="w-full py-3.5 font-bold text-[15px] rounded-2xl flex items-center justify-center gap-2 bg-[#1C4ED8] hover:bg-blue-700 text-white shadow-sm shadow-blue-200 active:scale-[0.98] transition-all"
            >
              Fund Escrow to Start Work
            </button>
          </div>
        )}

        {/* BUYER VIEW: Accepted and Paid (Job actively running) */}
        {job.status === "Accepted" && role === "buyer" && isPaid && (
          <div className="flex gap-2">
            <button
              onClick={() => alert("Update request sent to seller.")}
              className="w-full py-3.5 font-bold text-[15px] rounded-2xl flex items-center justify-center gap-2 bg-blue-50 text-blue-700 border border-blue-200 active:scale-[0.98] transition-all"
            >
              Request Progress Update
            </button>
          </div>
        )}

        {/* SELLER VIEW: Accepted (Job actively running) */}
        {jobStatus === "Accepted" && role === "seller" && (
          <div className="flex gap-2">
            <button
              onClick={() => setShowSubmitModal(true)}
              className="w-full py-3.5 font-bold text-[15px] rounded-2xl flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white shadow-sm shadow-green-200 active:scale-[0.98] transition-all"
            >
              <CheckIcon />
              Submit Work
            </button>
          </div>
        )}

        {/* SELLER VIEW: Payment button after Delivery */}
        {jobStatus === "Delivered" && role === "seller" && (
          <div className="flex gap-2">
            <div className="w-full py-3.5 font-bold text-[15px] rounded-2xl flex items-center justify-center gap-2 bg-purple-100 text-purple-700 border border-purple-200">
              Work Submitted. Awaiting Client Approval.
            </div>
          </div>
        )}

        {/* BUYER VIEW: Delivered (Needs Review) */}
        {jobStatus === "Delivered" && role === "buyer" && (
          <div className="flex gap-2">
            <button
              onClick={() => alert("Revision requested.")}
              className="w-[30%] py-3.5 font-bold text-[13px] rounded-2xl flex items-center justify-center bg-orange-50 text-orange-600 border border-orange-200 active:scale-[0.98] transition-all"
            >
              Revision
            </button>
            <button
              onClick={handleMarkComplete}
              disabled={isCompleting}
              className={`w-[70%] py-3.5 font-bold text-[14px] rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                isCompleting
                  ? "bg-green-400 cursor-not-allowed text-white"
                  : "bg-green-600 hover:bg-green-700 text-white shadow-sm shadow-green-200"
              }`}
            >
              {isCompleting ? "Processing..." : "Approve & Pay"}
            </button>
          </div>
        )}

        {/* BUYER VIEW: Delivered - Dispute Option underneath */}
        {jobStatus === "Delivered" && role === "buyer" && (
          <div className="text-center mt-1">
            <button
              onClick={() => alert("Dispute resolution center opened.")}
              className="text-[11px] font-bold text-slate-400 hover:text-red-500 transition-colors"
            >
              Something wrong? Raise a dispute
            </button>
          </div>
        )}

        {/* SELLER VIEW: Delivered and Payment Made - Show Mark as Completed */}
        {jobStatus === "Delivered" && role === "seller" && paymentMade && (
          <div className="flex gap-2">
            <button
              onClick={handleMarkComplete}
              disabled={isCompleting}
              className={`w-full py-3.5 font-bold text-[15px] rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                isCompleting
                  ? "bg-green-400 cursor-not-allowed text-white"
                  : "bg-green-600 hover:bg-green-700 text-white shadow-sm shadow-green-200"
              }`}
            >
              {isCompleting ? (
                <svg
                  className="animate-spin h-5 w-5"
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
              ) : (
                <CheckIcon />
              )}
              {isCompleting ? "Completing..." : "Mark as Completed"}
            </button>
          </div>
        )}

        {/* BOTH: Completed */}
        {jobStatus === "Completed" && (
          <div className="space-y-2">
            <div className="w-full py-3 font-bold text-[14px] rounded-2xl flex items-center justify-center gap-2 bg-green-50 text-green-700 border border-green-200">
              <CheckIcon />
              Job Completed successfully!
            </div>
            <button
              onClick={() =>
                navigate("/student-review", { state: { completedId: job.id } })
              }
              className="w-full py-3.5 font-bold text-[15px] rounded-2xl flex items-center justify-center gap-2 bg-[#1C4ED8] hover:bg-blue-700 text-white shadow-md shadow-blue-200 active:scale-[0.98] transition-all"
            >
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
                  d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                />
              </svg>
              Leave a Review
            </button>
          </div>
        )}

        {/* Home indicator spacing */}
        <div className="flex justify-center">
          <div className="w-28 h-1 bg-slate-200 rounded-full" />
        </div>
      </div>

      {/* Work Submission Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              Submit Your Work
            </h2>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Attachments
              </label>
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 text-center">
                <input
                  type="file"
                  multiple
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer text-blue-600 font-semibold"
                >
                  Click to upload files
                </label>
                <p className="text-xs text-slate-500 mt-1">
                  You can add multiple files.
                </p>
              </div>
              <div className="mt-3 space-y-2">
                {attachments.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-slate-50 p-2 rounded-lg"
                  >
                    <span className="text-sm font-medium text-slate-700 truncate">
                      {file.name}
                    </span>
                    <button
                      onClick={() => removeAttachment(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Message (Optional)
              </label>
              <textarea
                value={submissionMessage}
                onChange={(e) => setSubmissionMessage(e.target.value)}
                rows={3}
                placeholder="Add a message for the client..."
                className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitWork}
                disabled={isSubmitting || attachments.length === 0}
                className="flex-1 py-3 bg-green-600 text-white font-bold rounded-xl disabled:opacity-50"
              >
                {isSubmitting ? "Submitting..." : "Submit Work"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentJobDescription;
