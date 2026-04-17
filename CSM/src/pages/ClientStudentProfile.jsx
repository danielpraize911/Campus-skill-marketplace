import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

// Icons
const ArrowLeftIcon = () => (
  <svg
    className="w-6 h-6 text-slate-800"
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

const DotsVerticalIcon = () => (
  <svg
    className="w-6 h-6 text-slate-800"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
    />
  </svg>
);

const MailIcon = () => (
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
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
);

const StarIcon = ({ filled = true }) => (
  <svg
    className={`w-4 h-4 ${filled ? "text-yellow-400" : "text-slate-300"}`}
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const SendIcon = () => (
  <svg
    className="w-5 h-5 text-white"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
    />
  </svg>
);

// Bottom Nav Icons
const HomeOutline = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-slate-400 group-hover:text-slate-600 transition-colors"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
    />
  </svg>
);

const SearchOutline = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-slate-400 group-hover:text-slate-600 transition-colors"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

const ChatOutline = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-slate-400 group-hover:text-slate-600 transition-colors"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
    />
  </svg>
);

const UserOutline = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-slate-400 group-hover:text-slate-600 transition-colors"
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

const SKILLS = [
  "Figma",
  "React",
  "Prototyping",
  "User Testing",
  "Tailwind CSS",
  "Adobe XD",
];

const REVIEWS = [
  {
    id: 1,
    name: "Jordan Smith",
    rating: 5,
    text: "Alex was amazing to work with! He delivered the landing page design ahead of schedule and took my feedback perfectly.",
  },
  {
    id: 2,
    name: "Maria Garcia",
    rating: 4,
    text: "Great attention to detail. The prototypes were very high-fidelity and helped us secure funding.",
  },
];

const PORTFOLIO_ITEMS = [
  { id: 1, color: "bg-slate-100" },
  { id: 2, color: "bg-slate-100" },
  { id: 3, color: "bg-slate-100" },
  { id: 4, color: "bg-slate-100" },
];

function ClientStudentProfile() {
  const navigate = useNavigate();
  const location = useLocation();
  const skill = location.state?.skill || {
    title: "UI/UX Designer",
    student: "Alex Rivera",
    department: "Computer Science",
    price: "$25/hr",
    rating: 4.9,
    reviews: 124,
    avatar: "https://i.pravatar.cc/150?img=11",
  };

  const handleSendRequest = () => {
    navigate("/client-send-job-request", { state: { skill } });
  };

  const handleMessage = () => {
    navigate("/client-messages");
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans pb-28">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center justify-between border-b border-slate-100 sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 hover:bg-slate-50 rounded-full transition-colors"
        >
          <ArrowLeftIcon />
        </button>
        <h1 className="text-lg font-bold text-slate-900">Student Profile</h1>
        <button className="p-2 -mr-2 hover:bg-slate-50 rounded-full transition-colors">
          <DotsVerticalIcon />
        </button>
      </div>

      {/* Profile Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Profile Header */}
        <div className="bg-white px-5 pt-6 pb-8">
          <div className="flex flex-col items-center text-center">
            {/* Avatar */}
            <div className="relative mb-4">
              <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-lg">
                <img
                  src={skill.avatar}
                  alt={skill.student}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              {skill.student}
            </h2>
            <p className="text-blue-600 font-bold text-sm mt-1">
              {skill.title} • {skill.department}
            </p>

            <div className="flex items-center gap-2 mt-3 bg-slate-100 px-4 py-2 rounded-full">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} filled={i < Math.floor(skill.rating)} />
                ))}
              </div>
              <span className="text-sm font-bold text-slate-700">
                {skill.rating}
              </span>
              <span className="text-sm text-slate-500">
                ({skill.reviews} reviews)
              </span>
            </div>
          </div>
        </div>

        {/* Bio Section */}
        <div className="px-5 py-6">
          <h3 className="text-lg font-bold text-slate-900 mb-3">Bio</h3>
          <p className="text-[15px] text-slate-600 leading-relaxed">
            Passionate UI/UX designer with 3 years of experience creating
            intuitive digital experiences. Specializing in mobile-first design,
            interactive prototyping, and user research. Currently a junior at
            Tech University.
          </p>
        </div>

        {/* Contact Information Section */}
        <div className="px-5 pb-6">
          <h3 className="text-lg font-bold text-slate-900 mb-3">
            Contact Information
          </h3>
          <div className="bg-blue-50 rounded-2xl p-4 space-y-3">
            {/* Email */}
            <div className="flex items-center gap-3">
              <MailIcon />
              <div>
                <p className="text-xs text-slate-500 font-bold">Email</p>
                <p className="text-sm text-slate-700 font-medium">
                  alex.rivera@email.com
                </p>
              </div>
            </div>
            {/* Phone */}
            <div className="flex items-center gap-3">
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
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <div>
                <p className="text-xs text-slate-500 font-bold">Phone</p>
                <p className="text-sm text-slate-700 font-medium">
                  +234 812 345 6789
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="px-5 pb-6">
          <h3 className="text-lg font-bold text-slate-900 mb-3">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((skillName) => (
              <span
                key={skillName}
                className="px-4 py-2 bg-blue-50 text-blue-600 text-sm font-bold rounded-xl"
              >
                {skillName}
              </span>
            ))}
          </div>
        </div>

        {/* Portfolio Section */}
        <div className="px-5 pb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold text-slate-900">Portfolio</h3>
            <button className="text-blue-600 text-sm font-bold">
              View All
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {PORTFOLIO_ITEMS.map((item) => (
              <div
                key={item.id}
                className={`${item.color} aspect-square rounded-2xl`}
              ></div>
            ))}
          </div>
        </div>

        {/* Client Reviews Section */}
        <div className="px-5 pb-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">
            Client Reviews
          </h3>
          <div className="space-y-4">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-2xl p-4 border border-slate-100"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-200 rounded-full"></div>
                    <span className="font-bold text-slate-900">
                      {review.name}
                    </span>
                  </div>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} filled={i < review.rating} />
                    ))}
                  </div>
                </div>
                <p className="text-[15px] text-slate-600 leading-relaxed">
                  "{review.text}"
                </p>
              </div>
            ))}
          </div>
          <button className="w-full text-center py-4 text-slate-500 font-bold text-sm mt-2">
            Read All {skill.reviews} Reviews
          </button>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-5 py-4 pb-safe z-20">
        <div className="flex gap-3">
          <button
            onClick={handleMessage}
            className="w-14 h-14 flex items-center justify-center border-2 border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors"
          >
            <MailIcon />
          </button>
          <button
            onClick={handleSendRequest}
            className="flex-1 bg-blue-600 text-white font-bold text-[16px] py-4 rounded-2xl hover:bg-blue-700 transition-colors active:scale-[0.98] flex items-center justify-center gap-2"
          >
            Send Job Request
          </button>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-[88px] left-0 right-0 bg-white border-t border-slate-100 flex justify-around items-center px-2 py-3 z-10 sm:hidden">
        <Link
          to="/client-dashboard"
          className="flex flex-col items-center p-1 group"
        >
          <HomeOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Home
          </span>
        </Link>
        <Link
          to="/client-search"
          className="flex flex-col items-center p-1 group"
        >
          <SearchOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Search
          </span>
        </Link>
        <Link
          to="/client-messages"
          className="flex flex-col items-center p-1 group"
        >
          <ChatOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Messages
          </span>
        </Link>
        <Link
          to="/client-profile"
          className="flex flex-col items-center p-1 group"
        >
          <UserOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Profile
          </span>
        </Link>
      </div>
    </div>
  );
}

export default ClientStudentProfile;
