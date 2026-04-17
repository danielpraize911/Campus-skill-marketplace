import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// ─── Icons ─────────────────────────────────────────────────────────────────
const ArrowLeftIcon = () => (
  <svg className="w-6 h-6 text-slate-800" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);

const EyeIcon = () => (
  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const EyeOffIcon = () => (
  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
  </svg>
);

const CheckCircleOutline = () => (
  <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const ExclamationCircleOutline = () => (
  <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const ChatBubbleIcon = () => (
  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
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

export default function StudentSecurity() {
  const navigate = useNavigate();
  // State for toggling password visibility
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Form states
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [isUpdating, setIsUpdating] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      setToastMessage("Please fill in all fields");
      setTimeout(() => setToastMessage(""), 3000);
      return;
    }
    if (newPassword !== confirmPassword) {
      setToastMessage("New passwords do not match");
      setTimeout(() => setToastMessage(""), 3000);
      return;
    }
    
    setIsUpdating(true);
    setTimeout(() => {
      setToastMessage("Password updated successfully!");
      setIsUpdating(false);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => setToastMessage(""), 3000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans pb-[100px] relative">
      
      {/* ─── Header ─── */}
      <div className="bg-[#F8F9FB] px-5 py-5 flex items-center justify-between sticky top-0 z-10 border-b border-slate-100/50">
        <button className="p-1 -ml-1 text-slate-800" onClick={() => navigate(-1)}>
          <ArrowLeftIcon />
        </button>
        <h1 className="text-[18px] font-black text-[#111827] tracking-tight absolute left-1/2 -translate-x-1/2">Security</h1>
      </div>

      <div className="flex-1 px-5 pt-6 max-w-md mx-auto w-full relative">
        
        {/* Change Password Section */}
        <h2 className="text-[20px] font-black text-[#111827] mb-6 pl-1 tracking-tight">Change Password</h2>

        <form onSubmit={handleUpdatePassword} className="space-y-4 mb-10 pl-1 pr-1">
          {/* Current Password */}
          <div>
             <label className="block text-[13px] font-bold text-[#334155] mb-2">Current Password</label>
             <div className="relative flex items-center">
                <input
                  type={showCurrent ? "text" : "password"}
                  value={currentPassword}
                  onChange={e => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white border border-slate-200 py-3.5 pl-4 pr-12 rounded-full text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all shadow-sm"
                />
                <button type="button" onClick={() => setShowCurrent(!showCurrent)} className="absolute right-4 text-slate-400 hover:text-slate-600 p-1">
                  {showCurrent ? <EyeOffIcon /> : <EyeIcon />}
                </button>
             </div>
          </div>

          {/* New Password */}
          <div>
             <label className="block text-[13px] font-bold text-[#334155] mb-2">New Password</label>
             <div className="relative flex items-center">
                <input
                  type={showNew ? "text" : "password"}
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white border border-slate-200 py-3.5 pl-4 pr-12 rounded-full text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all shadow-sm"
                />
                <button type="button" onClick={() => setShowNew(!showNew)} className="absolute right-4 text-slate-400 hover:text-slate-600 p-1">
                  {showNew ? <EyeOffIcon /> : <EyeIcon />}
                </button>
             </div>
          </div>

          {/* Confirm New Password */}
          <div className="pb-2">
             <label className="block text-[13px] font-bold text-[#334155] mb-2">Confirm New Password</label>
             <div className="relative flex items-center">
                <input
                  type={showConfirm ? "text" : "password"}
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white border border-slate-200 py-3.5 pl-4 pr-12 rounded-full text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all shadow-sm"
                />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-4 text-slate-400 hover:text-slate-600 p-1">
                  {showConfirm ? <EyeOffIcon /> : <EyeIcon />}
                </button>
             </div>
          </div>

          <button 
            type="submit" 
            disabled={isUpdating}
            className="w-full py-4 bg-[#1C4ED8] hover:bg-blue-700 text-white font-bold text-[15px] rounded-full shadow-[0_8px_20px_rgba(28,78,216,0.25)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-80"
          >
            {isUpdating ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Updating...</span>
              </>
            ) : "Update Password"}
          </button>
        </form>

        {/* Login History */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[16px] font-extrabold text-[#111827] tracking-tight">Login History</h2>
          <button 
            onClick={() => alert("Full login history coming soon")}
            className="text-[13px] font-bold text-blue-600 hover:text-blue-800 transition-colors"
          >
            View All
          </button>
        </div>

        <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm mx-1 mb-10">
          {/* Success Item */}
          <div className="p-4 flex items-start justify-between border-b border-slate-50">
            <div className="flex items-start gap-3">
              <div className="mt-0.5"><CheckCircleOutline /></div>
              <div>
                <p className="text-[14px] font-extrabold text-[#111827] mb-0.5 tracking-tight">Successful Login</p>
                <p className="text-[11px] font-medium text-slate-500">Oct 24, 2023 • 10:45 AM</p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-slate-400 mt-1">192.168.1.1</span>
          </div>
          
          {/* Failure Item */}
          <div className="p-4 flex items-start justify-between">
            <div className="flex items-start gap-3">
               <div className="mt-0.5"><ExclamationCircleOutline /></div>
              <div>
                <p className="text-[14px] font-extrabold text-[#111827] mb-0.5 tracking-tight">Failed Login Attempt</p>
                <p className="text-[11px] font-medium text-slate-500">Oct 23, 2023 • 09:12 PM</p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-slate-400 mt-1">82.12.45.11</span>
          </div>
        </div>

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
