import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useProfile } from "../context/ProfileContext";



const ArrowLeftIcon = () => (
  <svg className="w-5 h-5 text-slate-800" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);

const BankIconLarge = () => (
  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const ShieldCheckOutline = () => (
  <svg className="w-5 h-5 flex-shrink-0 text-blue-600 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);



// Navigation icons
const HomeOutline = () => (
  <svg className="w-5 h-5 mx-auto mb-1 text-slate-400 group-hover:text-slate-600 transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);
const BriefcaseOutline = () => (
   <svg className="w-5 h-5 mx-auto mb-1 text-slate-400 group-hover:text-slate-600 transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
     <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
   </svg>
 );
 const BrainOutline = () => (
   <svg className="w-5 h-5 mx-auto mb-1 text-slate-400 group-hover:text-slate-600 transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
     <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
     <line strokeLinecap="round" strokeLinejoin="round" x1="9" y1="21" x2="15" y2="21" />
   </svg>
 );
 const UserSolid = () => (
   <svg className="w-5 h-5 mx-auto mb-1 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
     <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
   </svg>
 );

export default function StudentAddBank() {
  const { profile, updateProfile } = useProfile();
  const navigate = useNavigate();
  const [bank, setBank] = useState("");
  const [accountNum, setAccountNum] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const [isLinkingCard, setIsLinkingCard] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!bank || !accountNum) return;

    setIsLinkingCard(true);

    const bankNameFormatted = {
      chase: "Chase Bank",
      bofa: "Bank of America",
      wells: "Wells Fargo",
      citi: "Citibank"
    }[bank] || bank;

    const ending = accountNum.slice(-4) || "0000";
    const newBank = {
      id: Date.now(),
      name: bankNameFormatted,
      ending: ending
    };

    updateProfile({ banks: [...(profile.banks || []), newBank] });
    setToastMessage("Bank account linked securely!");

    // Simulate linking, then back to methods
    setTimeout(() => {
      setIsLinkingCard(false);
      navigate(-1);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans pb-[100px] relative">
      
      {/* ─── Header ─── */}
      <div className="bg-white px-5 py-5 flex items-center justify-between sticky top-0 z-10 border-b border-slate-100 shadow-sm">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-slate-800">
          <ArrowLeftIcon />
        </button>
        <h1 className="text-[18px] font-black text-[#111827] tracking-tight">Add Bank Account</h1>
        <div className="w-6 h-6"></div> {/* Spacer for centering */}
      </div>

      <div className="flex-1 px-5 pt-8 max-w-md mx-auto w-full relative">
        
        {/* Header Icon & Text */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 bg-[#EDF2FA] rounded-full flex flex-col items-center justify-center mb-4 border border-blue-50 relative">
             <div className="absolute inset-x-0 bottom-4 w-10 mx-auto border-t-2 border-blue-600"></div>
             <BankIconLarge />
          </div>
          <h2 className="text-[22px] font-black text-[#111827] text-center mb-2">Secure Bank Link</h2>
          <p className="text-slate-500 font-medium text-[14px] text-center max-w-[260px] leading-relaxed mx-auto">
            Link your bank account to receive payments from jobs and sales on campus.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Bank Name Dropdown */}
          <div>
            <label className="block text-[13px] font-bold text-slate-700 mb-2">Bank Name</label>
            <div className="relative">
              <select
                value={bank}
                onChange={(e) => setBank(e.target.value)}
                className="w-full bg-white border border-slate-200 px-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all appearance-none cursor-pointer shadow-sm"
              >
                <option value="" disabled>Select your bank</option>
                <option value="chase">Chase Bank</option>
                <option value="bofa">Bank of America</option>
                <option value="wells">Wells Fargo</option>
                <option value="citi">Citibank</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <ChevronDownIcon />
              </div>
            </div>
          </div>

          {/* Account Holder Name */}
          <div>
            <label className="block text-[13px] font-bold text-slate-700 mb-2">Account Holder Name</label>
            <input
              type="text"
              placeholder="Johnathan Doe"
              className="w-full bg-white border border-slate-200 px-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
            />
          </div>

          {/* Routing Number */}
          <div>
            <label className="block text-[13px] font-bold text-slate-700 mb-2">Routing Number</label>
            <input
              type="text"
              placeholder="9-digit routing number"
              maxLength={9}
              className="w-full bg-white border border-slate-200 px-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
            />
          </div>

          {/* Account Number */}
          <div>
            <label className="block text-[13px] font-bold text-slate-700 mb-2">Account Number</label>
            <input
              type="text"
              value={accountNum}
              onChange={(e) => setAccountNum(e.target.value)}
              placeholder="Enter account number"
              required
              className="w-full bg-white border border-slate-200 px-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
            />
          </div>

          {/* Security Notice */}
          <div className="mt-8 bg-[#EDF2FA] rounded-2xl p-4 flex gap-3 items-start border border-[#E0E7F5]">
            <ShieldCheckOutline />
            <p className="text-[12px] font-bold text-[#1C4ED8] leading-relaxed pt-1">
              Your banking information is encrypted and stored securely. We do not share your details with buyers or sellers.
            </p>
          </div>

          {/* Submit Button */}
          <div className="pt-4 pb-12">
            <button 
              type="submit" 
              disabled={isLinkingCard}
              className="w-full py-4 bg-[#1C4ED8] hover:bg-blue-700 text-white font-bold text-base rounded-2xl shadow-[0_8px_20px_rgba(28,78,216,0.3)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-80 disabled:cursor-not-allowed"
            >
              {isLinkingCard ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Linking...</span>
                </>
              ) : "Link Bank Account"}
            </button>
          </div>
        </form>

      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-full shadow-lg text-[13px] font-bold z-50 animate-fade-in-up">
          {toastMessage}
        </div>
      )}
    
    </div>
  );
}
