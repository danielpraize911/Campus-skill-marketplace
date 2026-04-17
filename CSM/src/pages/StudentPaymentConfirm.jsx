import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// ─── Icons ─────────────────────────────────────────────────────────────────
const MenuIcon = () => (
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
      d="M4 6h16M4 12h16M4 18h16"
    />
  </svg>
);

const UserAvatarIcon = () => (
  <svg
    className="w-6 h-6 text-orange-400"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path
      fillRule="evenodd"
      d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
      clipRule="evenodd"
    />
  </svg>
);

const ArrowLeftIcon = () => (
  <svg
    className="w-4 h-4 mr-1.5"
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

const VerifiedIcon = () => (
  <svg
    className="w-3.5 h-3.5 text-blue-600 mr-1"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    />
  </svg>
);

const WalletIcon = () => (
  <svg
    className="w-4 h-4 text-blue-500 mr-1.5"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
    />
  </svg>
);

const EscrowShieldIcon = () => (
  <svg
    className="w-7 h-7 text-blue-600 flex-shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    />
  </svg>
);

const SendArrowIcon = () => (
  <svg
    className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M14 5l7 7m0 0l-7 7m7-7H3"
    />
  </svg>
);

export default function StudentPaymentConfirm() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  // Read data passed from init screen
  const { job, method, amount } = location.state || {
    job: {
      id: "demo",
      client: "Danny Praise",
      title: "Python Tutoring",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    method: "p2p",
    amount: "50.00",
  };

  const handleConfirm = () => {
    setIsProcessing(true);
    setTimeout(() => {
      // Simulate successful payment, redirect back to job description with paymentMade flag
      navigate("/student-job-description", {
        state: { request: job, isPaid: true, paymentMade: true },
        replace: true,
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans pb-[80px]">
      {/* ─── Header ─── */}
      <div className="bg-white px-5 py-5 flex items-center justify-between sticky top-0 z-10 shadow-sm border-b border-slate-100">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1">
          <MenuIcon />
        </button>
        <h1 className="text-[17px] font-black text-slate-900 tracking-tight">
          CampusPay
        </h1>
        <div className="w-9 h-9 bg-orange-100 rounded-full flex items-center justify-center border-2 border-blue-600 overflow-hidden">
          <UserAvatarIcon />
        </div>
      </div>

      <div className="flex-1 px-5 pt-8 max-w-md mx-auto w-full">
        {/* Back Link & Title */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-[10px] font-black tracking-widest uppercase text-blue-600 mb-6 hover:text-blue-800 transition-colors"
        >
          <ArrowLeftIcon />
          Back to Marketplace
        </button>

        <h2 className="text-[28px] font-black text-[#111827] leading-tight mb-2">
          Payment Confirmation
        </h2>
        <p className="text-slate-500 font-medium text-[14px] leading-relaxed mb-8">
          Review your transaction details before proceeding.
        </p>

        {/* Recipient Card */}
        <div className="bg-white rounded-3xl p-5 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.06)] border border-slate-100 mb-6 flex items-center gap-4">
          <div className="relative">
            <div className="w-14 h-14 rounded-full overflow-hidden bg-slate-100">
              <img
                src={job.avatar}
                alt={job.client}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div>
            <p className="text-[10px] font-black tracking-widest text-slate-400 uppercase mb-0.5">
              Recipient
            </p>
            <p className="text-[18px] font-black text-[#111827] leading-none mb-1.5">
              {job.client}
            </p>
            <div className="flex items-center text-[12px] font-bold text-blue-600">
              <VerifiedIcon />
              Verified Tutor
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.06)] border border-slate-100 mb-6">
          <h3 className="text-[15px] font-black text-[#111827] mb-6">
            Summary
          </h3>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between items-center text-[14px]">
              <span className="text-slate-500 font-medium tracking-wide">
                Service
              </span>
              <span className="text-[#111827] font-bold">{job.title}</span>
            </div>
            <div className="flex justify-between items-center text-[14px]">
              <span className="text-slate-500 font-medium tracking-wide">
                Duration
              </span>
              <span className="text-[#111827] font-bold">1 Hour Session</span>
            </div>
            <div className="flex justify-between items-center text-[14px]">
              <span className="text-slate-500 font-medium tracking-wide">
                Payment Method
              </span>
              <span className="text-[#111827] font-bold flex items-center">
                <WalletIcon />
                {method === "p2p" ? "Campus Wallet" : "Bank Transfer"}
              </span>
            </div>
          </div>

          {/* CSM Account Info (If P2P) */}
          {method === "p2p" && (
            <div className="bg-slate-50 rounded-xl p-4 mb-6 border border-slate-100">
              <p className="text-[10px] font-black tracking-widest text-slate-400 uppercase mb-2">
                CSM Transfer Details
              </p>
              <div className="flex justify-between items-center">
                <span className="text-slate-600 font-medium text-sm">
                  Account ID
                </span>
                <span className="text-[#111827] font-mono font-bold text-sm">
                  CSM-{Math.floor(100000 + Math.random() * 900000)}
                </span>
              </div>
            </div>
          )}

          {/* Student Bank Info (If Bank) */}
          {method === "bank" && (
            <div className="bg-slate-50 rounded-xl p-4 mb-6 border border-slate-100">
              <p className="text-[10px] font-black tracking-widest text-slate-400 uppercase mb-2">
                Bank Transfer Details
              </p>
              <div className="flex justify-between items-center mb-2">
                <span className="text-slate-600 font-medium text-sm">
                  Bank Name
                </span>
                <span className="text-[#111827] font-bold text-sm">
                  Chase Bank
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600 font-medium text-sm">
                  Account Ending
                </span>
                <span className="text-[#111827] font-mono font-bold text-sm">
                  •••• 4209
                </span>
              </div>
            </div>
          )}

          <div className="pt-6 border-t border-slate-100 flex justify-between items-end">
            <span className="text-[16px] font-black text-[#111827]">
              Total Amount
            </span>
            <span className="text-[28px] font-black text-blue-600 leading-none">
              ${amount}
            </span>
          </div>
        </div>

        {/* Escrow Notice */}
        <div className="bg-[#EEF2FF] rounded-2xl p-5 flex gap-4 items-start mb-8">
          <EscrowShieldIcon />
          <p className="text-[12px] font-medium text-slate-600 leading-relaxed pt-1">
            This payment is protected by CampusPay Escrow. Funds will be
            released to the tutor only after the session completion.
          </p>
        </div>

        {/* Confirm Button */}
        <button
          onClick={handleConfirm}
          disabled={isProcessing}
          className={`w-full py-4.5 font-bold text-base rounded-[20px] shadow-lg flex items-center justify-center transition-all group active:scale-[0.98] ${
            isProcessing
              ? "bg-blue-400 text-white cursor-not-allowed shadow-none"
              : "bg-[#1C4ED8] hover:bg-blue-700 text-white shadow-blue-200"
          }`}
        >
          {isProcessing ? (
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
          ) : (
            <>
              Confirm & Send Payment
              <SendArrowIcon />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
