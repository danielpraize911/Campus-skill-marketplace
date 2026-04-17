import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// ─── Icons ─────────────────────────────────────────────────────────────────
const ArrowLeftIcon = () => (
  <svg className="w-6 h-6 text-slate-800" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);

const BlockSymbolIcon = () => (
  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
  </svg>
);

const DocumentIcon = () => (
  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

export default function ClientPrivacy() {
  const navigate = useNavigate();
  const [profileVisibility, setProfileVisibility] = useState(true);
  const [showSpending, setShowSpending] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [dataSharing, setDataSharing] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans pb-[100px] relative">
      
      {/* ─── Header ─── */}
      <div className="bg-white px-5 py-5 flex items-center justify-between sticky top-0 z-10 border-b border-slate-100 shadow-sm">
        <button className="p-1 -ml-1 text-slate-800" onClick={() => navigate(-1)}>
          <ArrowLeftIcon />
        </button>
        <h1 className="text-[18px] font-black text-[#111827] tracking-tight absolute left-1/2 -translate-x-1/2">Privacy Settings</h1>
      </div>

      <div className="flex-1 w-full max-w-md mx-auto relative pt-8 pb-10">
        
        {/* Visibility & Profile */}
        <h2 className="text-[12px] font-black tracking-widest text-[#718096] uppercase mb-4 px-5">Visibility & Profile</h2>
        <div className="bg-white border-y border-slate-100 mb-8">
          <div className="px-5 py-4 flex items-center justify-between border-b border-slate-100">
            <div>
              <p className="text-[15px] font-extrabold text-[#111827] mb-1">Profile Visibility</p>
              <p className="text-[13px] font-medium text-slate-500">Public vs Campus Only</p>
            </div>
            <button 
              onClick={() => setProfileVisibility(!profileVisibility)}
              className={`w-12 h-[26px] rounded-full flex items-center p-0.5 transition-colors duration-300 ${profileVisibility ? 'bg-[#1C4ED8]' : 'bg-slate-200'}`}
            >
              <div className={`w-[22px] h-[22px] bg-white rounded-full shadow-sm transform transition-transform duration-300 ${profileVisibility ? 'translate-x-[22px]' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="px-5 py-5 flex items-center justify-between">
            <p className="text-[15px] font-extrabold text-[#111827]">Show Spending on Profile</p>
            <button 
              onClick={() => setShowSpending(!showSpending)}
              className={`w-12 h-[26px] rounded-full flex items-center p-0.5 transition-colors duration-300 ${showSpending ? 'bg-[#1C4ED8]' : 'bg-slate-200'}`}
            >
              <div className={`w-[22px] h-[22px] bg-white rounded-full shadow-sm transform transition-transform duration-300 ${showSpending ? 'translate-x-[22px]' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>

        {/* Communications & Data */}
        <h2 className="text-[12px] font-black tracking-widest text-[#718096] uppercase mb-4 px-5">Communications & Data</h2>
        <div className="bg-white border-y border-slate-100 mb-8">
          <div className="px-5 py-4 flex items-center justify-between border-b border-slate-100">
            <p className="text-[15px] font-extrabold text-[#111827]">Email Notifications</p>
            <button 
              onClick={() => setEmailNotifications(!emailNotifications)}
              className={`w-12 h-[26px] rounded-full flex items-center p-0.5 transition-colors duration-300 ${emailNotifications ? 'bg-[#1C4ED8]' : 'bg-slate-200'}`}
            >
              <div className={`w-[22px] h-[22px] bg-white rounded-full shadow-sm transform transition-transform duration-300 ${emailNotifications ? 'translate-x-[22px]' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="px-5 py-4 flex items-center justify-between">
            <div>
              <p className="text-[15px] font-extrabold text-[#111827] mb-1">Data Sharing</p>
              <p className="text-[13px] font-medium text-slate-500">Share with marketplace partners</p>
            </div>
            <button 
              onClick={() => setDataSharing(!dataSharing)}
              className={`w-12 h-[26px] rounded-full flex items-center p-0.5 transition-colors duration-300 ${dataSharing ? 'bg-[#1C4ED8]' : 'bg-slate-200'}`}
            >
              <div className={`w-[22px] h-[22px] bg-white rounded-full shadow-sm transform transition-transform duration-300 ${dataSharing ? 'translate-x-[22px]' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>

        {/* Safety */}
        <h2 className="text-[12px] font-black tracking-widest text-[#718096] uppercase mb-4 px-5">Safety</h2>
        <div className="bg-white border-y border-slate-100 mb-8">
          <button 
            onClick={() => alert("Feature coming soon")}
            className="w-full px-5 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors active:bg-slate-100"
          >
            <div className="flex items-center gap-3">
              <BlockSymbolIcon />
              <span className="font-extrabold text-[#111827] text-[15px]">Blocked Users</span>
            </div>
            <ChevronRightIcon />
          </button>
        </div>

        {/* Resources */}
        <h2 className="text-[12px] font-black tracking-widest text-[#718096] uppercase mb-4 px-5">Resources</h2>
        <div className="bg-white border-y border-slate-100 mb-8">
          <button 
            onClick={() => alert("Privacy Policy coming soon")}
            className="w-full px-5 py-4 flex items-center justify-between border-b border-slate-100 hover:bg-slate-50 transition-colors active:bg-slate-100"
          >
            <div className="flex items-center gap-3">
              <DocumentIcon />
              <span className="font-extrabold text-[#111827] text-[15px]">Privacy Policy</span>
            </div>
            <ExternalLinkIcon />
          </button>
          
          <button 
            onClick={() => alert("Terms of Service coming soon")}
            className="w-full px-5 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors active:bg-slate-100"
          >
            <div className="flex items-center gap-3">
              <div className="-ml-0.5">
                 <svg className="w-[22px] h-[22px] text-slate-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                 </svg>
              </div>
              <span className="font-extrabold text-[#111827] text-[15px] pl-[1.5px]">Terms of Service</span>
            </div>
            <ExternalLinkIcon />
          </button>
        </div>

        {/* Logout */}
        <div className="px-5 pt-2 pb-8">
           <button 
             onClick={handleLogout}
             className="w-full py-4 bg-white border border-red-200 text-red-600 rounded-2xl font-black text-[15px] shadow-sm hover:bg-red-50 hover:border-red-300 transition-all flex items-center justify-center gap-2"
           >
             {isLoggingOut ? (
               <>
                 <svg className="animate-spin h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24">
                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                 </svg>
                 <span>Logging out...</span>
               </>
             ) : "Logout"}
           </button>
        </div>

      </div>
    </div>
  );
}
