import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useProfile } from "../context/ProfileContext";

// ─── Icons ─────────────────────────────────────────────────────────────────

const ArrowLeftIcon = () => (
  <svg className="w-5 h-5 text-slate-800" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);

const BankIcon = () => (
  <svg className="w-6 h-6 text-slate-600 group-hover:text-slate-800 transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

const TrashIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const PlusCircleIcon = () => (
  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const UserIcon = () => (
  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const BankBuildingIcon = () => (
  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg className="w-6 h-6 flex-shrink-0 text-blue-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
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

export default function StudentPaymentMethods() {
  const navigate = useNavigate();
  const { profile, updateProfile } = useProfile();
  
  const [p2pName, setP2pName] = useState(profile.p2pInfo?.name || "");
  const [p2pBank, setP2pBank] = useState(profile.p2pInfo?.bank || "");
  const [p2pAccount, setP2pAccount] = useState(profile.p2pInfo?.account || "");
  const [toastMessage, setToastMessage] = useState("");
  const [isUpdatingP2P, setIsUpdatingP2P] = useState(false);

  const handleUpdateP2P = (e) => {
    e.preventDefault();
    if (!p2pName || !p2pBank || !p2pAccount) {
      setToastMessage("Please fill in all fields");
      setTimeout(() => setToastMessage(""), 3000);
      return;
    }
    
    setIsUpdatingP2P(true);
    setTimeout(() => {
      // Create a formatted bank object
      const ending = p2pAccount.slice(-4) || "0000";
      const newBank = {
        id: Date.now(),
        name: p2pBank,
        ending: ending
      };
      
      // Update P2P info AND append to banks array
      updateProfile({ 
        p2pInfo: { name: p2pName, bank: p2pBank, account: p2pAccount },
        banks: [...banks, newBank]
      });
      
      setToastMessage("P2P Information Updated Successfully!");
      setIsUpdatingP2P(false);
      // Clear inputs since it's now a linked bank
      setP2pName("");
      setP2pBank("");
      setP2pAccount("");
      setTimeout(() => setToastMessage(""), 3000);
    }, 1000);
  };

  const banks = profile.banks || [];

  const [editingBank, setEditingBank] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEnding, setEditEnding] = useState("");
  const [isUpdatingBank, setIsUpdatingBank] = useState(false);

  const openEditModal = (bank) => {
    setEditingBank(bank);
    setEditName(bank.name);
    setEditEnding(bank.ending);
  };

  const closeEditModal = () => {
    setEditingBank(null);
  };

  const handleDeleteBank = (id) => {
    updateProfile({ banks: banks.filter(b => b.id !== id) });
    closeEditModal();
  };

  const handleUpdateBank = (e) => {
    e.preventDefault();
    setIsUpdatingBank(true);
    setTimeout(() => {
      updateProfile({ banks: banks.map(b => b.id === editingBank.id ? { ...b, name: editName, ending: editEnding } : b) });
      setIsUpdatingBank(false);
      closeEditModal();
      setToastMessage("Bank account updated!");
      setTimeout(() => setToastMessage(""), 3000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans pb-[100px] relative">
      
      {/* ─── Header ─── */}
      <div className="bg-[#F8F9FB] px-5 py-5 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-1 text-slate-800">
            <ArrowLeftIcon />
          </button>
          <h1 className="text-[18px] font-black text-[#111827] tracking-tight">Payment Methods</h1>
        </div>
        <div className="flex items-center gap-2">
           <Link to="/student-payment-history" className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600" title="Payment History">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
           </Link>
        </div>
      </div>

      <div className="flex-1 px-5 pt-3 max-w-md mx-auto w-full relative">
        
        {/* Linked Bank Accounts */}
        <div className="flex items-center justify-between mb-4 pl-1">
          <h2 className="text-[18px] font-black text-[#111827]">Linked Bank Accounts</h2>
          <span className="text-[11px] font-extrabold text-blue-600 bg-blue-100 px-2.5 py-1 rounded-full">Secure</span>
        </div>

        <div className="space-y-3 mb-8">
          {banks.map((bank) => (
            <button 
              key={bank.id}
              onClick={() => openEditModal(bank)}
              className="w-full bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm border border-slate-100 transition-transform active:scale-[0.98] group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-50 flex items-center justify-center rounded-xl border border-slate-100 group-hover:bg-slate-100 transition-colors">
                  <BankIcon />
                </div>
                <div className="text-left">
                  <p className="font-extrabold text-[#111827] text-[15px] mb-0.5">{bank.name}</p>
                  <p className="text-slate-500 font-medium text-[13px]">Ending in ••{bank.ending}</p>
                </div>
              </div>
              <ChevronRightIcon />
            </button>
          ))}

          <Link
            to="/student-add-bank"
            className="w-full border-2 border-dashed border-blue-200 rounded-2xl p-4 flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors active:scale-[0.98]"
          >
            <PlusCircleIcon />
            <span className="font-extrabold text-blue-600 text-[15px]">Add Bank Account</span>
          </Link>
        </div>

        {/* P2P Payment Info */}
        <h2 className="text-[18px] font-black text-[#111827] mb-4 pl-1">P2P Payment Info</h2>
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 mb-8">
          <p className="text-[14px] text-slate-500 font-medium mb-6 leading-relaxed">
            Link your mobile number or Campus ID to receive quick payments from other students.
          </p>

          <form onSubmit={handleUpdateP2P}>
            <div className="mb-4">
              <label className="block text-[10px] font-black tracking-widest text-slate-400 uppercase mb-2">Account Name</label>
              <div className="relative flex items-center">
                <div className="absolute left-4">
                  <UserIcon />
                </div>
                <input
                  type="text"
                  value={p2pName}
                  onChange={(e) => setP2pName(e.target.value)}
                  placeholder="e.g. Johnathan Doe"
                  className="w-full bg-[#F8F9FB] rounded-2xl py-3.5 pl-11 pr-4 text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all border border-transparent focus:border-blue-200"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-[10px] font-black tracking-widest text-slate-400 uppercase mb-2">Bank Name</label>
              <div className="relative flex items-center">
                <div className="absolute left-4">
                  <BankBuildingIcon />
                </div>
                <input
                  type="text"
                  value={p2pBank}
                  onChange={(e) => setP2pBank(e.target.value)}
                  placeholder="e.g. Chase Bank"
                  className="w-full bg-[#F8F9FB] rounded-2xl py-3.5 pl-11 pr-4 text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all border border-transparent focus:border-blue-200"
                />
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-[10px] font-black tracking-widest text-slate-400 uppercase mb-2">Account Number</label>
              <div className="relative flex items-center">
                <div className="absolute left-4">
                  <span className="font-bold text-slate-400 text-[18px]">#</span>
                </div>
                <input
                  type="text"
                  value={p2pAccount}
                  onChange={(e) => setP2pAccount(e.target.value)}
                  placeholder="e.g. 1234567890"
                  className="w-full bg-[#F8F9FB] rounded-2xl py-3.5 pl-11 pr-4 text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all border border-transparent focus:border-blue-200"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isUpdatingP2P}
              className="w-full py-3.5 bg-[#1C4ED8] hover:bg-blue-700 text-white font-bold text-[15px] rounded-2xl shadow-[0_8px_20px_rgba(28,78,216,0.2)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-80 disabled:cursor-not-allowed"
            >
              {isUpdatingP2P ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Updating...</span>
                </>
              ) : (
                "Update P2P Info"
              )}
            </button>
          </form>
        </div>

        {/* Encryption Notice */}
        <div className="bg-[#EEF2FF] rounded-2xl p-5 flex gap-4 items-start mb-4">
          <ShieldCheckIcon />
          <div>
            <p className="font-bold text-blue-700 text-[13px] mb-1">Encryption Active</p>
            <p className="text-[12px] font-medium text-slate-600 leading-relaxed">
              Your payment information is encrypted and stored securely. We never share your full bank details.
            </p>
          </div>
        </div>

      </div>

      {/* Edit Bank Modal */}
      {editingBank && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl animate-fade-in-up">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-black text-[#111827] text-[17px]">Edit Bank Account</h3>
              <button onClick={closeEditModal} className="text-slate-400 hover:text-slate-600 p-1">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
            
            <form onSubmit={handleUpdateBank} className="p-5">
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-[12px] font-bold text-slate-700 mb-1.5">Bank Name</label>
                  <input type="text" value={editName} onChange={e => setEditName(e.target.value)} required
                    className="w-full bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-xl text-[14px] font-medium focus:outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-50" />
                </div>
                <div>
                  <label className="block text-[12px] font-bold text-slate-700 mb-1.5">Account Ending</label>
                  <input type="text" value={editEnding} onChange={e => setEditEnding(e.target.value)} required maxLength={4}
                    className="w-full bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-xl text-[14px] font-medium focus:outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-50" />
                </div>
              </div>
              
              <div className="flex gap-3">
                <button type="button" onClick={() => handleDeleteBank(editingBank.id)}
                  className="flex items-center justify-center gap-1.5 px-4 py-3 bg-red-50 text-red-600 rounded-xl font-bold text-[14px] hover:bg-red-100 transition-colors">
                  <TrashIcon />
                </button>
                <button type="submit"
                  disabled={isUpdatingBank}
                  className="flex-1 py-3 bg-[#1C4ED8] hover:bg-blue-700 text-white rounded-xl font-bold text-[14px] shadow-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-80 disabled:cursor-not-allowed">
                  {isUpdatingBank ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Saving...</span>
                    </>
                  ) : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-full shadow-lg text-[13px] font-bold z-50 animate-fade-in-up">
          {toastMessage}
        </div>
      )}
    
    </div>
  );
}
