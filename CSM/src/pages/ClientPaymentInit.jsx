import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// ─── Icons ─────────────────────────────────────────────────────────────────
const MenuIcon = () => (
  <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const UserOutlineIcon = () => (
  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const CapIcon = () => (
  <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path d="M12 14l9-5-9-5-9 5 9 5z" />
    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
  </svg>
);

const TransferIcon = () => (
  <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
  </svg>
);

const BankIcon = () => (
  <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
);

export default function ClientPaymentInit() {
  const navigate = useNavigate();
  const location = useLocation();
  const job = location.state?.job || {
    id: "demo",
    worker: "Alex Rivers",
    title: "UI/UX Design for Student App",
    avatar: "https://i.pravatar.cc/150?img=11",
    price: "$250.00",
  };

  const amount = job.price.replace(/[^0-9.]/g, "");
  const [method, setMethod] = useState("p2p");

  const handleContinue = () => {
    // Save payment info to localStorage
    const paymentData = {
      jobId: job.id,
      amount: amount,
      method: method,
      paidTo: job.worker,
      date: new Date().toISOString(),
    };

    // Get existing payments
    const existingPayments = JSON.parse(localStorage.getItem("csm_client_payments") || "[]");
    existingPayments.push(paymentData);
    localStorage.setItem("csm_client_payments", JSON.stringify(existingPayments));

    // Update job status to include payment
    const existingJobs = JSON.parse(localStorage.getItem("csm_client_orders") || "[]");
    const updatedJobs = existingJobs.map(j => 
      j.id === job.id ? { ...j, paymentStatus: "paid", paymentMethod: method, paymentDate: new Date().toISOString() } : j
    );
    localStorage.setItem("csm_client_orders", JSON.stringify(updatedJobs));

    // Navigate to confirmation
    navigate("/client-payment-confirm", { state: { job, paymentData } });
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans pb-[80px]">
      
      {/* ─── Header ─── */}
      <div className="bg-white px-5 py-5 flex items-center justify-between sticky top-0 z-10 shadow-sm border-b border-slate-100">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1">
          <MenuIcon />
        </button>
        <h1 className="text-[17px] font-black text-slate-900 tracking-tight">Initiate Payment</h1>
        <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center">
          <UserOutlineIcon />
        </div>
      </div>

      <div className="flex-1 px-5 pt-10 max-w-md mx-auto w-full">
        
        {/* Profile Info */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-24 h-24 rounded-full border-4 border-white shadow-md overflow-hidden mb-4">
            <img src={job.avatar} alt={job.worker} className="w-full h-full object-cover" />
          </div>
          <h2 className="text-2xl font-black text-[#111827] mb-1">{job.worker}</h2>
          <div className="flex items-center text-blue-600 font-bold text-[13px]">
            <CapIcon />
            {job.title}
          </div>
        </div>

        {/* Amount */}
        <div className="flex flex-col items-center mb-12">
          <div className="flex items-baseline text-[#111827]">
            <span className="text-3xl font-bold text-blue-400 mr-1.5 transform translate-y-[-4px]">$</span>
            <span className="text-6xl font-black tracking-tighter">{amount}</span>
          </div>
          <p className="text-slate-500 font-semibold text-sm mt-3">Payment amount for completed work</p>
        </div>

        {/* Payment Methods */}
        <div className="space-y-4">
          <p className="text-[11px] font-black tracking-widest text-[#111827] uppercase mb-4 pl-1">Select Payment Method</p>

          <button
            onClick={() => setMethod("p2p")}
            className={`w-full flex items-center p-4 rounded-2xl border-2 transition-all group ${
              method === "p2p" ? "border-blue-600 bg-white shadow-sm" : "border-slate-100 bg-white hover:border-blue-200"
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mr-4 flex-shrink-0">
              <TransferIcon />
            </div>
            <div className="flex-1 text-left">
              <p className="font-bold text-[#111827] text-sm group-hover:text-blue-600 transition-colors">P2P Transfer</p>
              <p className="text-xs text-slate-500 font-medium mt-0.5">Direct peer-to-peer transfer</p>
            </div>
            {method === "p2p" && (
              <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </button>

          <button
            onClick={() => setMethod("bank")}
            className={`w-full flex items-center p-4 rounded-2xl border-2 transition-all group ${
              method === "bank" ? "border-blue-600 bg-white shadow-sm" : "border-slate-100 bg-white hover:border-blue-200"
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mr-4 flex-shrink-0">
              <BankIcon />
            </div>
            <div className="flex-1 text-left">
              <p className="font-bold text-[#111827] text-sm group-hover:text-blue-600 transition-colors">Direct Bank Payment</p>
              <p className="text-xs text-slate-500 font-medium mt-0.5">Transfer directly to bank account</p>
            </div>
            {method === "bank" && (
              <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        </div>

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          className="w-full mt-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[15px] rounded-2xl shadow-lg shadow-blue-200 transition-all active:scale-[0.98]"
        >
          Continue to Payment
        </button>

        <p className="text-center text-xs text-slate-400 mt-4">
          By continuing, you agree to process this payment securely
        </p>
      </div>
    </div>
  );
}
