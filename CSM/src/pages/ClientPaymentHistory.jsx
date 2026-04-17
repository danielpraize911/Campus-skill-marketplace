import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { transactionAPI } from "../utils/api";

// ─── Icons ─────────────────────────────────────────────────────────────────

const ArrowLeftIcon = () => (
  <svg
    className="w-5 h-5 text-slate-800"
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

const FilterIcon = () => (
  <svg
    className="w-5 h-5 text-slate-600"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
    />
  </svg>
);

const ArrowDownLeftIcon = () => (
  <svg
    className="w-5 h-5 text-red-600"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19.5 4.5l-15 15m0 0h11.25m-11.25 0V8.25"
    />
  </svg>
);

const ArrowUpRightIcon = () => (
  <svg
    className="w-5 h-5 text-green-600"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
    />
  </svg>
);

const PlusIcon = () => (
  <svg
    className="w-6 h-6 text-white"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);

export default function ClientPaymentHistory() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("All");

  const transactions = [
    {
      id: "tx-101",
      title: "Payment to Alex Rivers",
      description: "Logo Design Project",
      date: "Today, 2:30 PM",
      amount: "-$240.00",
      type: "paid",
      status: "Completed",
      method: "Visa ****4242",
    },
    {
      id: "tx-102",
      title: "Payment to Sarah Chen",
      description: "Web Development",
      date: "Yesterday, 11:15 AM",
      amount: "-$500.00",
      type: "paid",
      status: "Completed",
      method: "Mastercard ****5555",
    },
    {
      id: "tx-103",
      title: "Refund from Naomi Clarke",
      description: "Project Cancelled",
      date: "Mar 10, 2026",
      amount: "+$150.00",
      type: "refund",
      status: "Completed",
      method: "Visa ****4242",
    },
    {
      id: "tx-104",
      title: "Platform Fee",
      description: "Service Fee",
      date: "Mar 8, 2026",
      amount: "-$25.00",
      type: "fee",
      status: "Completed",
      method: "Auto-debit",
    },
    {
      id: "tx-105",
      title: "Payment to Marcus Wright",
      description: "Content Writing",
      date: "Mar 5, 2026",
      amount: "-$120.00",
      type: "paid",
      status: "Completed",
      method: "Visa ****4242",
    },
  ];

  const filteredTransactions = transactions.filter((tx) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Payments" && tx.type === "paid") return true;
    if (activeFilter === "Refunds" && tx.type === "refund") return true;
    if (activeFilter === "Fees" && tx.type === "fee") return true;
    return false;
  });

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans pb-[100px] relative">
      {/* ─── Header ─── */}
      <div className="bg-[#F8F9FB] px-5 py-5 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-1 text-slate-800">
            <ArrowLeftIcon />
          </button>
          <h1 className="text-[18px] font-black text-[#111827] tracking-tight">
            Payment History
          </h1>
        </div>
        <Link
          to="/client-payment-methods"
          className="p-2 bg-blue-600 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
        >
          <PlusIcon />
        </Link>
      </div>

      {/* Total Spent Card */}
      <div className="px-5 mb-4">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-6 text-white shadow-lg">
          <p className="text-blue-100 text-sm font-medium mb-1">Total Spent</p>
          <p className="text-3xl font-black">$1,735.00</p>
          <div className="flex items-center gap-4 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-blue-100">12 Payments</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <span className="text-blue-100">1 Refund</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 px-5 pt-3 max-w-md mx-auto w-full relative">
        {/* Filters */}
        <div className="flex overflow-x-auto gap-2 pb-4 -mx-5 px-5 scrollbar-hide">
          <button
            onClick={() => setActiveFilter("All")}
            className={`px-4 py-2 rounded-full text-[13px] font-bold whitespace-nowrap transition-colors ${activeFilter === "All" ? "bg-slate-800 text-white" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"}`}
          >
            All
          </button>
          <button
            onClick={() => setActiveFilter("Payments")}
            className={`px-4 py-2 rounded-full text-[13px] font-bold whitespace-nowrap transition-colors ${activeFilter === "Payments" ? "bg-slate-800 text-white" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"}`}
          >
            Payments
          </button>
          <button
            onClick={() => setActiveFilter("Refunds")}
            className={`px-4 py-2 rounded-full text-[13px] font-bold whitespace-nowrap transition-colors ${activeFilter === "Refunds" ? "bg-slate-800 text-white" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"}`}
          >
            Refunds
          </button>
          <button
            onClick={() => setActiveFilter("Fees")}
            className={`px-4 py-2 rounded-full text-[13px] font-bold whitespace-nowrap transition-colors ${activeFilter === "Fees" ? "bg-slate-800 text-white" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"}`}
          >
            Fees
          </button>
        </div>

        {/* Transaction List */}
        <div className="space-y-3 pb-8">
          {filteredTransactions.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-slate-500 font-medium">
                No transactions found.
              </p>
            </div>
          ) : (
            filteredTransactions.map((tx) => (
              <div
                key={tx.id}
                className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 transition-transform active:scale-[0.98]"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${tx.type === "refund" ? "bg-green-50" : "bg-red-50"}`}
                    >
                      {tx.type === "refund" ? (
                        <ArrowUpRightIcon />
                      ) : (
                        <ArrowDownLeftIcon />
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-[#111827] text-[15px] leading-tight mb-0.5">
                        {tx.title}
                      </p>
                      <p className="text-[12px] font-medium text-slate-500">
                        {tx.description}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-black text-[16px] mb-0.5 ${tx.type === "refund" ? "text-green-600" : "text-[#111827]"}`}
                    >
                      {tx.amount}
                    </p>
                    <p className="text-[10px] font-bold text-slate-400">
                      {tx.date}
                    </p>
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-between border-t border-slate-50">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${tx.status === "Completed" ? "bg-green-500" : "bg-orange-500 animate-pulse"}`}
                    ></span>
                    <span className="text-[11px] font-bold text-slate-600">
                      {tx.status}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-slate-400">
                    {tx.method}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Payment Methods Link */}
        <Link
          to="/client-payment-methods"
          className="block w-full bg-white border border-slate-200 rounded-2xl p-4 mb-6 hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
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
                    d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <div>
                <p className="font-bold text-slate-900">Payment Methods</p>
                <p className="text-xs text-slate-500">Manage your cards</p>
              </div>
            </div>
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
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </Link>
      </div>
    </div>
  );
}
