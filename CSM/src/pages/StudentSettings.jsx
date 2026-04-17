import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const MenuIcon = () => (
  <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);
const ChevronRightIcon = () => (
  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);
const HomeOutline = () => (
  <svg className="w-6 h-6 mx-auto mb-1 text-slate-400 group-hover:text-slate-600 transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);
const BriefcaseOutline = () => (
  <svg className="w-6 h-6 mx-auto mb-1 text-slate-400 group-hover:text-slate-600 transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);
const BrainOutline = () => (
  <svg className="w-6 h-6 mx-auto mb-1 text-slate-400 group-hover:text-slate-600 transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    <line strokeLinecap="round" strokeLinejoin="round" x1="9" y1="21" x2="15" y2="21" />
  </svg>
);
const UserSolid = () => (
  <svg className="w-6 h-6 mx-auto mb-1 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
  </svg>
);
const ChatBubbleIcon = () => (
  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);

const SETTINGS_ITEMS = [
  {
    label: "Personal Information",
    sub: "Name, email, student ID",
    href: "/student-edit-profile",
    icon: (
      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    label: "Security & Password",
    sub: "2FA, password management",
    href: "/student-security",
    icon: (
      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
  {
    label: "Notification Preferences",
    sub: "Push, email, and SMS alerts",
    href: "/student-notifications",
    icon: (
      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
  },
  {
    label: "Payment Methods",
    sub: "Saved cards and wallet",
    href: "/student-payment-methods",
    icon: (
      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    label: "Privacy Settings",
    sub: "Profile visibility, data usage",
    href: "/student-privacy",
    icon: (
      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

function StudentSettings() {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const navigate = useNavigate();

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      setIsDeleting(false);
      setShowDeleteConfirm(false);
      navigate("/register");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#F0F4FA] font-sans flex flex-col pb-24">

      {/* Header */}
      <div className="sticky top-0 bg-[#F0F4FA] z-10 px-5 pt-6 pb-4 flex items-center justify-between">
        <button onClick={() => setIsMobileMenuOpen(true)}>
          <MenuIcon />
        </button>
        <h1 className="text-[17px] font-extrabold text-slate-900 tracking-tight">Settings</h1>
        <Link to="/student-profile">
          <div className="w-9 h-9 rounded-full overflow-hidden bg-slate-200 border-2 border-white shadow-sm">
            <img src="https://i.pravatar.cc/150?img=7" alt="profile" className="w-full h-full object-cover" />
          </div>
        </Link>
      </div>

      <div className="max-w-2xl mx-auto w-full px-4 py-2 space-y-6">

        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 flex flex-col items-center text-center">
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-blue-50 shadow-md">
              <img src="https://i.pravatar.cc/150?img=7" alt="profile" className="w-full h-full object-cover" />
            </div>
            <Link
              to="/student-edit-profile"
              className="absolute bottom-1 right-1 w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center border-2 border-white shadow"
            >
              <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </Link>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Alex Johnson</h2>
          <p className="text-[13px] text-slate-500 font-medium mt-1">Computer Science Major · Senior</p>
          <span className="mt-3 px-4 py-1.5 bg-blue-50 text-blue-600 text-[12px] font-extrabold rounded-full tracking-wide">
            Expert Level Seller
          </span>
        </div>

        {/* Account Preferences */}
        <div>
          <p className="text-[11px] font-black text-slate-400 tracking-[0.2em] uppercase mb-3 px-1">Account Preferences</p>
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden divide-y divide-slate-100">
            {SETTINGS_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="flex items-center gap-4 px-4 py-4 hover:bg-slate-50 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{item.label}</p>
                  <p className="text-[12px] text-slate-400 font-medium mt-0.5">{item.sub}</p>
                </div>
                <ChevronRightIcon />
              </Link>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div>
          <p className="text-[11px] font-black text-red-400 tracking-[0.2em] uppercase mb-3 px-1">Danger Zone</p>
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="flex items-center gap-4 px-4 py-4 w-full hover:bg-red-50 transition-colors group"
            >
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <div className="flex-1 text-left">
                <p className="text-[15px] font-bold text-red-500">Delete Account</p>
                <p className="text-[12px] text-slate-400 font-medium mt-0.5">Permanently remove your data</p>
              </div>
              <ChevronRightIcon />
            </button>
          </div>
        </div>

        {/* Logout */}
        <Link
          to="/login"
          className="block w-full text-center py-4 bg-white border border-slate-200 rounded-3xl text-slate-600 font-bold text-[15px] hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all shadow-sm"
        >
          Log Out
        </Link>

      </div>

      {/* Delete Confirm Bottom Sheet */}
      {showDeleteConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-end"
          style={{ backgroundColor: "rgba(15,23,42,0.5)" }}
          onClick={() => setShowDeleteConfirm(false)}
        >
          <div
            className="w-full bg-white rounded-t-3xl p-6 shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-6" />
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 text-center mb-2">Delete Account?</h2>
            <p className="text-[14px] text-slate-500 font-medium text-center mb-6 leading-relaxed">
              This action is permanent and cannot be undone. All your data, skills, and reviews will be lost.
            </p>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="w-full py-4 bg-red-500 text-white font-bold text-[15px] rounded-2xl hover:bg-red-600 transition mb-3 active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-75"
            >
              {isDeleting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Deleting...
                </>
              ) : (
                "Yes, Delete My Account"
              )}
            </button>
            <button
              onClick={() => setShowDeleteConfirm(false)}
              className="w-full py-4 bg-slate-100 text-slate-600 font-bold text-[15px] rounded-2xl hover:bg-slate-200 transition active:scale-[0.98]"
            >
              Cancel
            </button>
          </div>
        </div>
      )}


    </div>
  );
}

export default StudentSettings;
