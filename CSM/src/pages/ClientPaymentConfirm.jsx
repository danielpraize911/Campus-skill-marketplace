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

export default function ClientPaymentConfirm() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  const { job, paymentData } = location.state || {
    job: {
      id: "demo",
      worker: "Alex Rivers",
      title: "UI/UX Design for Student App",
      avatar: "https://i.pravatar.cc/150?img=11",
      price: "$250.00",
    },
    paymentData: {
      method: "p2p",
      amount: "250.00",
    },
  };

  const handleConfirm = () => {
    setIsProcessing(true);
    setTimeout(() => {
      // Mark job as completed and paid
      const existingJobs = JSON.parse(
        localStorage.getItem("csm_client_orders") || "[]",
      );
      const updatedJobs = existingJobs.map((j) =>
        j.id === job.id
          ? {
              ...j,
              status: "Completed",
              paymentStatus: "confirmed",
              paymentConfirmedDate: new Date().toISOString(),
            }
          : j,
      );
      localStorage.setItem("csm_client_orders", JSON.stringify(updatedJobs));

      // Navigate to review page
      navigate("/client-review", { state: { job, paymentConfirmed: true } });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans pb-[80px]">
      {/* Header */}
      <div className="bg-white px-5 py-5 flex items-center justify-between sticky top-0 z-10 shadow-sm border-b border-slate-100">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1">
          <MenuIcon />
        </button>
        <h1 className="text-[17px] font-black text-slate-900 tracking-tight">
          Confirm Payment
        </h1>
        <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center">
          <VerifiedIcon />
        </div>
      </div>

      <div className="flex-1 px-5 pt-6 max-w-md mx-auto w-full">
        {/* Success Shield */}
        <div className="bg-white rounded-3xl border-2 border-blue-100 p-6 mb-6 text-center">
          <div className="flex justify-center mb-4">
            <EscrowShieldIcon />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">
            Secure Payment
          </h2>
          <p className="text-slate-500 text-sm font-medium">
            Your payment is protected and will be released upon completion
          </p>
        </div>

        {/* Payment Summary */}
        <div className="bg-white rounded-3xl border border-slate-100 p-5 mb-4">
          <h3 className="text-lg font-extrabold text-slate-900 mb-4">
            Payment Summary
          </h3>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-slate-500">Amount</span>
              <span className="text-xl font-black text-slate-900">
                ₦{paymentData.amount}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-slate-500">
                Payment Method
              </span>
              <span className="text-sm font-bold text-slate-900 capitalize">
                {paymentData.method === "p2p"
                  ? "P2P Transfer"
                  : "Bank Transfer"}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-slate-500">
                Service Fee
              </span>
              <span className="text-sm font-bold text-green-600">FREE</span>
            </div>

            <div className="border-t border-slate-100 pt-3 mt-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-slate-500">Total</span>
                <span className="text-2xl font-black text-blue-600">
                  ₦{paymentData.amount}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Recipient Info */}
        <div className="bg-white rounded-3xl border border-slate-100 p-5 mb-6">
          <h3 className="text-lg font-extrabold text-slate-900 mb-4">
            Sending To
          </h3>

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-sm">
              <img
                src={job.avatar}
                alt={job.worker}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <p className="font-bold text-slate-900">{job.worker}</p>
              <p className="text-xs text-slate-500 font-medium">{job.title}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-blue-600 flex items-center justify-end gap-1">
                Verified <VerifiedIcon />
              </p>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="bg-blue-50 rounded-2xl border border-blue-100 p-4 mb-6">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg
                className="w-4 h-4 text-blue-600"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-blue-900">
                Secure Transaction
              </p>
              <p className="text-xs text-blue-700 mt-1">
                This payment is encrypted and secure. Your financial information
                is always protected.
              </p>
            </div>
          </div>
        </div>

        {/* Confirm Button */}
        <button
          onClick={handleConfirm}
          disabled={isProcessing}
          className={`w-full py-4 rounded-2xl font-bold text-[15px] transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${
            isProcessing
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200"
          }`}
        >
          {isProcessing ? (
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
              Processing...
            </>
          ) : (
            <>
              <WalletIcon />
              Confirm & Pay
              <SendArrowIcon />
            </>
          )}
        </button>

        <button
          onClick={() => navigate(-1)}
          className="w-full py-3 mt-3 text-slate-500 font-bold hover:text-slate-700 transition-colors text-sm"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
