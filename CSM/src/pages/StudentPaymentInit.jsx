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

const UserOutlineIcon = () => (
  <svg
    className="w-5 h-5 text-blue-600"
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

const CapIcon = () => (
  <svg
    className="w-3.5 h-3.5 mr-1"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path d="M12 14l9-5-9-5-9 5 9 5z" />
    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
    />
  </svg>
);

const TransferIcon = () => (
  <svg
    className="w-6 h-6 text-blue-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
    />
  </svg>
);

const BankIcon = () => (
  <svg
    className="w-6 h-6 text-slate-500"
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

export default function StudentPaymentInit() {
  const navigate = useNavigate();
  const location = useLocation();
  const job = location.state?.job || {
    id: "demo",
    client: "Alex Johnson",
    title: "Python Tutoring",
    avatar: "https://i.pravatar.cc/150?img=12",
    price: "₦45.00",
  };

  const amount = job.price.replace(/[^0-9.]/g, "");
  const [method, setMethod] = useState("p2p");

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans pb-[80px]">
      {/* ─── Header ─── */}
      <div className="bg-white px-5 py-5 flex items-center justify-between sticky top-0 z-10 shadow-sm border-b border-slate-100">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1">
          <MenuIcon />
        </button>
        <h1 className="text-[17px] font-black text-slate-900 tracking-tight">
          Initiate Payment
        </h1>
        <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center">
          <UserOutlineIcon />
        </div>
      </div>

      <div className="flex-1 px-5 pt-10 max-w-md mx-auto w-full">
        {/* Profile Info */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-24 h-24 rounded-full border-4 border-white shadow-md overflow-hidden mb-4">
            <img
              src={job.avatar}
              alt={job.client}
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-2xl font-black text-[#111827] mb-1">
            {job.client}
          </h2>
          <div className="flex items-center text-blue-600 font-bold text-[13px]">
            <CapIcon />
            {job.title}
          </div>
        </div>

        {/* Amount */}
        <div className="flex flex-col items-center mb-12">
          <div className="flex items-baseline text-[#111827]">
            <span className="text-3xl font-bold text-blue-400 mr-1.5 transform translate-y-[-4px]">
              $
            </span>
            <span className="text-6xl font-black tracking-tighter">
              {amount}
            </span>
          </div>
          <p className="text-slate-500 font-semibold text-sm mt-3">
            Set amount for the completed job
          </p>
        </div>

        {/* Payment Methods */}
        <div className="space-y-4">
          <p className="text-[11px] font-black tracking-widest text-[#111827] uppercase mb-4 pl-1">
            Direct Payment
          </p>

          <button
            onClick={() => setMethod("p2p")}
            className={`w-full flex items-center p-4 rounded-2xl border-2 transition-all group ${
              method === "p2p"
                ? "border-blue-600 bg-white shadow-sm"
                : "border-slate-100 bg-white hover:border-blue-200"
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mr-4 flex-shrink-0">
              <TransferIcon />
            </div>
            <div className="flex-1 text-left">
              <p className="font-extrabold text-[#111827] text-[15px] mb-0.5">
                P2P Payment
              </p>
              <p className="text-slate-500 font-medium text-[12px]">
                Transfer to other students
              </p>
            </div>
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                method === "p2p" ? "border-blue-600" : "border-slate-300"
              }`}
            >
              {method === "p2p" && (
                <div className="w-2.5 h-2.5 bg-blue-600 rounded-full" />
              )}
            </div>
          </button>

          <button
            onClick={() => setMethod("bank")}
            className={`w-full flex items-center p-4 rounded-2xl border-2 transition-all group ${
              method === "bank"
                ? "border-blue-600 bg-white shadow-sm"
                : "border-slate-100 bg-white hover:border-blue-200"
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mr-4 flex-shrink-0">
              <BankIcon />
            </div>
            <div className="flex-1 text-left">
              <p className="font-extrabold text-[#111827] text-[15px] mb-0.5">
                Bank Transfer
              </p>
              <p className="text-slate-500 font-medium text-[12px]">
                Direct from linked account
              </p>
            </div>
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                method === "bank" ? "border-blue-600" : "border-slate-300"
              }`}
            >
              {method === "bank" && (
                <div className="w-2.5 h-2.5 bg-blue-600 rounded-full" />
              )}
            </div>
          </button>
        </div>

        {/* Proceed Button */}
        <div className="mt-12 mb-6">
          <button
            onClick={() =>
              navigate("/student-payment-confirm", {
                state: { job, method, amount },
              })
            }
            className="w-full py-4 bg-[#1C4ED8] hover:bg-blue-700 text-white font-bold text-base rounded-[20px] shadow-lg shadow-blue-200 active:scale-[0.98] transition-all"
          >
            Proceed to Pay
          </button>
        </div>
      </div>
    </div>
  );
}
