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
    className="w-5 h-5 text-green-600"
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
    className="w-5 h-5 text-orange-600"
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

export default function StudentPaymentHistory() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("All");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await transactionAPI.getAll?.();
        if (data && data.data) {
          const formatted = data.data.map((tx) => ({
            id: tx._id,
            title: tx.description,
            client: tx.relatedUser?.name || "CSM",
            date: new Date(tx.createdAt).toLocaleDateString(),
            amount: `${tx.type === "debit" ? "-" : "+"}₦${Math.abs(tx.amount).toFixed(2)}`,
            type:
              tx.type === "credit"
                ? "earned"
                : tx.type === "withdrawal"
                  ? "withdrawn"
                  : "fee",
            status: tx.status || "Completed",
            method: tx.method || "Marketplace Job",
            details: tx.details || "",
          }));
          setTransactions(formatted);
        }
      } catch (error) {
        console.error("Error fetching transactions:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  const filteredTransactions = transactions.filter((tx) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Earnings" && tx.type === "earned") return true;
    if (activeFilter === "Withdrawals" && tx.type === "withdrawn") return true;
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
            onClick={() => setActiveFilter("Earnings")}
            className={`px-4 py-2 rounded-full text-[13px] font-bold whitespace-nowrap transition-colors ${activeFilter === "Earnings" ? "bg-slate-800 text-white" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"}`}
          >
            Earnings
          </button>
          <button
            onClick={() => setActiveFilter("Withdrawals")}
            className={`px-4 py-2 rounded-full text-[13px] font-bold whitespace-nowrap transition-colors ${activeFilter === "Withdrawals" ? "bg-slate-800 text-white" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"}`}
          >
            Withdrawals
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
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${tx.type === "earned" ? "bg-green-50" : tx.type === "withdrawn" ? "bg-orange-50" : "bg-slate-100"}`}
                    >
                      {tx.type === "earned" ? (
                        <ArrowDownLeftIcon />
                      ) : (
                        <ArrowUpRightIcon />
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-[#111827] text-[15px] leading-tight mb-0.5">
                        {tx.title}
                      </p>
                      <p className="text-[12px] font-medium text-slate-500">
                        {tx.client}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-black text-[16px] mb-0.5 ${tx.type === "earned" ? "text-green-600" : "text-[#111827]"}`}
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
      </div>
    </div>
  );
}
