import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { userAPI, jobAPI } from "../utils/api";

const ArrowLeftIcon = () => (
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
      d="M10 19l-7-7m0 0l7-7m-7 7h18"
    />
  </svg>
);

const EditIcon = () => (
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
      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
    />
  </svg>
);

const MailIcon = () => (
  <svg
    className="w-5 h-5"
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

const PlusIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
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

// Bottom Nav Icons
const HomeOutline = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-slate-400"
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
    className="w-6 h-6 mx-auto mb-1 text-slate-400"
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
    className="w-6 h-6 mx-auto mb-1 text-slate-400 group-hover:text-slate-600"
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
const UserSolid = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-blue-600"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path
      fillRule="evenodd"
      d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
      clipRule="evenodd"
    />
  </svg>
);

function ClientProfile() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("jobs");
  const [profile, setProfile] = useState({});
  const [jobs, setJobs] = useState([]);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        if (user?.id) {
          const profileResponse = await userAPI.getById(user.id);
          // Extract data from response - backend returns { success: true, data: user }
          const profileData = profileResponse.data || profileResponse;
          setProfile(profileData);

          const jobsData = await jobAPI.getAll();
          setJobs(jobsData?.data?.jobs || []);

          // Assuming profile has reviews
          setReviews(profileData?.reviews || []);
        }
      } catch (error) {
        console.error("Error fetching profile data:", error);
      }
    };

    fetchProfileData();
  }, [user?.id, location.state?.refreshTime]);

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col pb-20 sm:pb-0">
      {/* Header */}
      <div className="sticky top-0 bg-white z-10 px-4 py-3 flex items-center justify-between border-b border-slate-100">
        <Link
          to="/client-dashboard"
          className="p-2 -ml-2 hover:bg-slate-50 rounded-full transition-colors"
        >
          <ArrowLeftIcon />
        </Link>
        <h1 className="text-lg font-bold text-slate-900 tracking-tight">
          Client Profile
        </h1>
        <button
          onClick={() => navigate("/client-edit-profile")}
          className="p-2 -mr-2 hover:bg-slate-50 rounded-full transition-colors"
          aria-label="Edit profile"
        >
          <EditIcon />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 py-6">
          {/* Profile Header Info */}
          <div className="flex flex-col items-center text-center">
            {/* Avatar Image container (using a gradient placeholder to mimic the image) */}
            <div className="w-28 h-28 rounded-full overflow-hidden mb-4 shadow-sm border-2 border-white ring-4 ring-slate-50">
              <div className="w-full h-full bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center text-white text-3xl font-bold">
                {profile.firstName?.charAt(0)}
                {profile.lastName?.charAt(0)}
              </div>
            </div>

            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {profile.firstName} {profile.lastName}
            </h2>
            <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mt-1 mb-2">
              {profile.companyName || "COMPANY"}
            </p>
            <p className="text-[15px] text-slate-600 px-4">
              {profile.profession || "Professional"}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6 w-full max-w-sm mx-auto">
            <Link
              to="/client-messages"
              className="flex-1 bg-blue-50/50 text-blue-700 font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-100 transition-colors"
            >
              <MailIcon />
              Message
            </Link>
            <Link
              to="/client-post-job-request"
              className="flex-1 bg-blue-600 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-transform active:scale-95"
            >
              <PlusIcon />
              Hire Again
            </Link>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3 mt-8">
            <div className="bg-white border text-center border-slate-100 rounded-2xl p-4 shadow-sm">
              <p className="text-[10px] font-bold text-slate-500 tracking-widest uppercase mb-1">
                POSTED
              </p>
              <p className="text-2xl font-extrabold text-slate-900">
                {jobs.length}
              </p>
            </div>
            <div className="bg-white border text-center border-slate-100 rounded-2xl p-4 shadow-sm">
              <p className="text-[10px] font-bold text-slate-500 tracking-widest uppercase mb-1">
                ACTIVE
              </p>
              <p className="text-2xl font-extrabold text-slate-900">
                {jobs.filter((j) => j.status === "open").length}
              </p>
            </div>
            <div className="bg-white border text-center border-slate-100 rounded-2xl p-4 shadow-sm">
              <p className="text-[10px] font-bold text-slate-500 tracking-widest uppercase mb-1">
                RATING
              </p>
              <div className="flex items-center justify-center gap-1">
                <p className="text-2xl font-extrabold text-slate-900">
                  {(profile.rating || 0).toFixed(1)}
                </p>
                <div className="mb-1">
                  <StarIcon />
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 mt-8">
            <h3 className="text-sm font-bold text-slate-900 mb-4">
              Contact Information
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MailIcon />
                <div>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                    Email
                  </p>
                  <p className="text-[14px] font-medium text-slate-800">
                    {profile.email}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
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
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <div>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                    Phone
                  </p>
                  <p className="text-[14px] font-medium text-slate-800">
                    {profile.phone}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-slate-200 mt-8 mb-6">
            <button
              onClick={() => setActiveTab("jobs")}
              className={`flex-1 text-center py-3 text-sm font-bold transition-colors ${
                activeTab === "jobs"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Active Jobs
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`flex-1 text-center py-3 text-sm font-bold transition-colors ${
                activeTab === "reviews"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Reviews
            </button>
            <button
              onClick={() => setActiveTab("about")}
              className={`flex-1 text-center py-3 text-sm font-bold transition-colors ${
                activeTab === "about"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              About
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === "jobs" && (
            <div className="space-y-4">
              {jobs.length > 0 ? (
                jobs.map((job) => (
                  <div
                    key={job._id}
                    className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-slate-900 leading-tight pr-4">
                        {job.title}
                      </h3>
                      <span
                        className={`${
                          job.status === "open"
                            ? "bg-green-100 text-green-700"
                            : "bg-slate-100 text-slate-600"
                        } text-[10px] font-bold px-2.5 py-1 rounded-md tracking-wider`}
                      >
                        {job.status?.toUpperCase() || "OPEN"}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-slate-500 mb-3">
                      Budget: ${job.budget} &bull; Posted{" "}
                      {new Date(job.createdAt).toLocaleDateString()}
                    </p>
                    <p className="text-[15px] text-slate-600 leading-relaxed mb-4 line-clamp-2">
                      {job.description}
                    </p>
                    <div className="flex gap-2">
                      {job.skills?.slice(0, 2).map((skill) => (
                        <span
                          key={skill}
                          className="bg-blue-50 text-blue-700 text-[11px] font-bold px-3 py-1.5 rounded-lg"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-slate-600">No active jobs posted</p>
                </div>
              )}
            </div>
          )}

          {/* Reviews Tab Content */}
          {activeTab === "reviews" && (
            <div className="mt-8">
              <h3 className="text-base font-extrabold text-slate-900 mb-5">
                Latest Reviews
              </h3>

              <div className="space-y-6">
                {reviews.length > 0 ? (
                  reviews.map((review, idx) => (
                    <div key={idx}>
                      <div className="flex gap-4">
                        <div className="w-12 h-12 bg-blue-400 rounded-full flex-shrink-0"></div>
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1">
                            <h4 className="font-bold text-slate-900 text-[15px]">
                              {review.reviewerName || "Reviewer"}
                            </h4>
                            <div className="flex items-center gap-1">
                              <StarIcon />
                              <span className="text-xs font-bold text-slate-800">
                                {review.rating || 5.0}
                              </span>
                            </div>
                          </div>
                          <p className="text-sm text-slate-600 leading-relaxed">
                            "{review.comment || review.text}"
                          </p>
                          <p className="text-xs text-slate-400 mt-2 font-medium">
                            {review.projectName || "Project"} •{" "}
                            {new Date(review.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      {idx < reviews.length - 1 && (
                        <div className="w-full h-px bg-slate-100 my-4"></div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-slate-600">No reviews yet</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* About Tab Content */}
          {activeTab === "about" && (
            <div className="mt-8 space-y-6">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 mb-3">
                  About {profile.firstName}
                </h3>
                <p className="text-[15px] text-slate-600 leading-relaxed">
                  {profile.bio || profile.profession || "Professional profile"}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">
                  Organization
                </h3>
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <p className="text-[15px] font-bold text-slate-900">
                    {profile.companyName}
                  </p>
                  <p className="text-sm text-slate-600 mt-1">
                    {profile.profession}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">
                  Member Since
                </h3>
                <p className="text-[15px] text-slate-600">
                  {profile.createdAt
                    ? new Date(profile.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                      })
                    : "Date unavailable"}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">
                  Total Projects Posted
                </h3>
                <p className="text-[15px] text-slate-600">
                  {jobs.length} {jobs.length === 1 ? "project" : "projects"}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Bottom Navigation Menu */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 flex justify-around items-center px-2 py-3 pb-safe z-20 sm:hidden">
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
        <Link to="/client-profile" className="flex flex-col items-center p-1">
          <UserSolid />
          <span className="text-[10px] font-bold text-blue-600">Profile</span>
        </Link>
      </div>
    </div>
  );
}

export default ClientProfile;
