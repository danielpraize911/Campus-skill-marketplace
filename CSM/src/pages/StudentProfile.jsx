import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { userAPI } from "../utils/api";
import { LoadingSpinner, ErrorMessage } from "../components/LoadingSpinner";
import domtoimage from "dom-to-image-more";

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

const ShareIcon = () => (
  <svg
    className="w-6 h-6 text-blue-600"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecapLinejoin="round"
      d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
    />
  </svg>
);

const ShareOutlineIcon = () => (
  <svg
    className="w-6 h-6 text-slate-400"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
    />
  </svg>
);
const BookmarkOutlineIcon = () => (
  <svg
    className="w-6 h-6 text-slate-400"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
    />
  </svg>
);
const MailOutlineIcon = () => (
  <svg
    className="w-6 h-6 text-slate-400"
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

const DotsVerticalIcon = () => (
  <svg
    className="w-6 h-6 text-blue-600"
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

const PencilEditIcon = () => (
  <svg
    className="w-5 h-5 text-blue-600"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
    />
  </svg>
);

const LightningBoltIcon = () => (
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
      d="M13 10V3L4 14h7v7l9-11h-7z"
    />
  </svg>
);

const ChatAltIcon = () => (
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
      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
    />
  </svg>
);

const StarIcon = ({ className = "w-4 h-4 text-blue-600" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
    />
  </svg>
);

const StarIconSolid = ({ className = "w-4 h-4 text-yellow-400" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const BadgeCheckIcon = () => (
  <svg
    className="w-5 h-5 text-blue-600 mb-2"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
    />
  </svg>
);

const GridIconBlue = () => (
  <svg
    className="w-5 h-5 text-blue-600 mb-4"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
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
const BriefcaseOutline = () => (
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
      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
);
const BrainOutline = () => (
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
      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
    />
    <line
      strokeLinecap="round"
      strokeLinejoin="round"
      x1="9"
      y1="21"
      x2="15"
      y2="21"
    />
  </svg>
);
const UserSolid = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-blue-600"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      fillRule="evenodd"
      d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
      clipRule="evenodd"
    />
  </svg>
);

function StudentProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showShareCard, setShowShareCard] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError(null);
        if (!user?.id) {
          throw new Error("User not logged in");
        }
        const response = await userAPI.getById(user.id);
        // Extract data from response - backend returns { success: true, data: user }
        const profileData = response.data || response;
        console.log(
          "StudentProfile fetched data - university:",
          profileData.university,
          "level:",
          profileData.level,
        ); // Debug
        setProfile(profileData);
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError(err?.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user?.id, location.state?.refreshTime]);

  if (loading) {
    return <LoadingSpinner message="Loading profile..." />;
  }

  if (error) {
    return (
      <ErrorMessage
        title="Failed to load profile"
        message={error}
        onRetry={() => window.location.reload()}
      />
    );
  }

  if (!profile) {
    return (
      <ErrorMessage
        title="Profile not found"
        message="The profile could not be loaded"
        onRetry={() => navigate(-1)}
      />
    );
  }

  const profileData = {
    fullName: profile.fullName || profile.name || "Student Profile",
    avatar:
      profile.avatar ||
      `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
    university: profile.university || "University",
    department: profile.department || "Department",
    level: profile.level || "Level",
    bio: profile.bio || profile.description || "No bio added yet",
    email: profile.email || "",
    phone: profile.phone || "",
    skills: profile.skills || [],
    rating: profile.rating || 0,
    reviews: profile.reviews?.length || 0,
    completedJobs: profile.completedJobs || 0,
    experiences: profile.experiences || [],
    portfolioItems: profile.portfolio || [],
    portfolioLink: profile.portfolioLink || "",
  };

  const handleShare = async () => {
    setIsSharing(true);
    try {
      // Small delay to ensure the DOM is fully rendered
      await new Promise((r) => setTimeout(r, 150));
      const card = document.getElementById("profile-card-content");
      if (!card) return;

      // Generate the blob using dom-to-image-more which supports modern CSS and has built-in CORS logic
      const blob = await domtoimage.toBlob(card, {
        bgcolor: "#ffffff",
        scale: 2,
        height: card.offsetHeight, // Explicitly set height
        width: card.offsetWidth, // Explicitly set width
        copyDefaultStyles: true,
        imagePlaceholder:
          "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
        style: {
          transform: "scale(1)",
          transformOrigin: "top left",
          // Force layout stability on the clone
          width: `${card.offsetWidth}px`,
          height: `${card.offsetHeight}px`,
          margin: "0",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          fontFamily: "system-ui, -apple-system, sans-serif",
        },
        // Filter out ignored elements and interactive states
        filter: (node) => {
          if (node.hasAttribute && node.hasAttribute("data-dom-ignore")) {
            return false;
          }
          return true;
        },
      });

      if (!blob) throw new Error("domtoimage returned null blob");

      const file = new File(
        [blob],
        `${profile.fullName.replace(/\s+/g, "_")}_CSM_Profile.png`,
        {
          type: "image/png",
        },
      );

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `${profile.fullName}'s Profile`,
          text: `Check out my skills and portfolio on Campus Skill Marketplace!`,
          files: [file],
        });
      } else {
        // Fallback: download the image
        const dataUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = file.name;
        link.href = dataUrl;
        link.click();
      }
    } catch (err) {
      console.error("Sharing Error:", err);
      alert(`Oops, sharing failed: ${err?.message || String(err)}`);
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col pb-20 sm:pb-8">
      {/* Header */}
      <div className="sticky top-0 bg-white z-10 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 hover:bg-slate-50 rounded-full transition-colors"
        >
          <ArrowLeftIcon />
        </button>
        <h1 className="text-lg font-bold text-slate-900 tracking-tight">
          Student Profile
        </h1>
        <div className="flex items-center gap-1 -mr-2">
          <button
            onClick={() => setShowShareCard(true)}
            className="p-2 hover:bg-slate-50 rounded-full transition-colors"
          >
            <ShareIcon />
          </button>
          <Link
            to="/student-edit-profile"
            className="p-2 hover:bg-blue-50 rounded-full transition-colors"
            title="Edit Profile"
          >
            <PencilEditIcon />
          </Link>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto w-full px-5 py-2">
          {/* Profile Header Info */}
          <div className="flex flex-col items-center text-center">
            <div className="relative">
              {/* Avatar Image container */}
              <div className="w-28 h-28 rounded-full overflow-hidden mb-4 shadow-sm border-2 border-white ring-4 ring-blue-50 bg-slate-100">
                <img
                  src={profileData.avatar}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Online Indicator */}
              <div className="absolute bottom-4 right-1 w-5 h-5 bg-green-500 border-4 border-white rounded-full"></div>
            </div>

            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {profile.firstName && profile.lastName
                ? `${profile.firstName} ${profile.lastName}`
                : profile.fullName || "Student Profile"}
            </h2>
            <div className="flex flex-col items-center mt-1.5 mb-4 space-y-0.5">
              {profile.university && (
                <p className="text-[14px] font-bold text-slate-800">
                  {profile.university}
                </p>
              )}
              <div className="flex items-center gap-1.5 text-[13px] font-bold text-blue-600">
                {profile.department && <span>{profile.department}</span>}
                {profile.department && profile.level && (
                  <span className="w-1 h-1 rounded-full bg-blue-300"></span>
                )}
                {profile.level && <span>{profile.level}</span>}
              </div>
            </div>
            <p className="text-[14px] text-slate-600 leading-relaxed px-2 font-medium">
              {profile.bio}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6 w-full max-w-sm mx-auto">
            <Link
              to="/student-jobs"
              className="flex-1 bg-blue-600 text-white font-bold py-3.5 px-4 rounded-3xl flex items-center justify-center gap-2 hover:bg-blue-700 shadow-md shadow-blue-200 transition-transform active:scale-95 text-sm"
            >
              <LightningBoltIcon />
              Explore Jobs
            </Link>
            <Link
              to="/student-messages"
              className="flex-1 bg-[#E8F0FE] text-blue-700 font-bold py-3.5 px-4 rounded-3xl flex items-center justify-center gap-2 hover:bg-blue-100 transition-colors text-sm text-center"
            >
              <ChatAltIcon />
              Message
            </Link>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3 mt-8">
            <div className="bg-blue-50/50 border text-center border-blue-100 rounded-3xl p-4 shadow-sm">
              <div className="flex items-center justify-center gap-1 mb-1">
                <p className="text-2xl font-extrabold text-blue-700">
                  {(profile.rating || 0).toFixed(1)}
                </p>
                <div className="mb-0.5">
                  <StarIcon />
                </div>
              </div>
              <p className="text-[9px] font-bold text-slate-500 tracking-[0.2em] uppercase">
                RATING
              </p>
            </div>
            <div className="bg-slate-50/50 border text-center border-slate-100 rounded-3xl p-4 shadow-sm">
              <p className="text-2xl font-extrabold text-slate-700 mb-1">
                {profile.reviews?.length || 0}
              </p>
              <p className="text-[9px] font-bold text-slate-500 tracking-[0.2em] uppercase">
                REVIEWS
              </p>
            </div>
            <div className="bg-slate-50/50 border text-center border-slate-100 rounded-3xl p-4 shadow-sm">
              <p className="text-2xl font-extrabold text-slate-700 mb-1">
                {profile.projectsCompleted || 0}
              </p>
              <p className="text-[9px] font-bold text-slate-500 tracking-[0.2em] uppercase">
                PROJECTS
              </p>
            </div>
          </div>

          {/* Skills Section */}
          {profile.skills?.length > 0 && (
            <div className="mt-8">
              <div className="flex items-center gap-2 mb-4">
                <BadgeCheckIcon />
                <h3 className="text-[17px] font-extrabold text-slate-900">
                  Skills & Expertise
                </h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-slate-50 border border-slate-100 text-slate-800 text-sm font-bold px-5 py-2 rounded-2xl shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Contact Information */}
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 mt-8">
            <h3 className="text-sm font-bold text-slate-900 mb-4">
              Contact Information
            </h3>
            <div className="space-y-3">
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
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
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

          {/* Experience Section */}
          {profile.experiences?.filter((e) => e.checked).length > 0 && (
            <div className="mt-10">
              <div className="flex items-center gap-2 mb-4">
                <svg
                  className="w-5 h-5 text-blue-600 mb-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <h3 className="text-[17px] font-extrabold text-slate-900">
                  Experience
                </h3>
              </div>
              <div className="space-y-4">
                {profile.experiences
                  .filter((e) => e.checked)
                  .map((exp, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                        <BriefcaseOutline />
                      </div>
                      <div>
                        <h4 className="text-[15px] font-bold text-slate-900">
                          {exp.title}
                        </h4>
                        <p className="text-[13px] text-slate-500 font-medium mt-0.5">
                          {exp.period}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Portfolio Section */}
          {profile.portfolioItems?.length > 0 && (
            <div className="mt-10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <GridIconBlue />
                  <h3 className="text-[17px] font-extrabold text-slate-900">
                    Portfolio
                  </h3>
                </div>
                {profile.portfolioLink && (
                  <a
                    href={profile.portfolioLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] font-extrabold text-blue-600 tracking-wider uppercase mb-3"
                  >
                    View All
                  </a>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                {profile.portfolioItems.map((item, idx) => (
                  <a
                    key={idx}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block aspect-[4/3] bg-slate-100 rounded-3xl shadow-sm border border-slate-200 overflow-hidden relative group hover:border-blue-300 transition-colors"
                  >
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <p className="text-[13px] font-bold text-slate-600 text-center group-hover:text-blue-600 transition-colors line-clamp-3">
                        {item.title}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Recent Reviews Section */}
          {profile.reviews && profile.reviews.length > 0 && (
            <div className="mt-10 mb-8">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-[17px] font-extrabold text-slate-900">
                  Recent Reviews
                </h3>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIconSolid
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(profile.rating || 0)
                          ? "text-yellow-400"
                          : "text-yellow-400 opacity-60"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {profile.reviews.map((review, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-50 rounded-3xl p-5 border border-slate-100 shadow-sm"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-200 text-blue-700 flex items-center justify-center text-[10px] font-bold">
                          {(
                            review.reviewerName?.charAt(0) || "U"
                          ).toUpperCase()}
                          {(
                            review.reviewerName?.split(" ")[1]?.charAt(0) || ""
                          ).toUpperCase()}
                        </div>
                        <span className="text-sm font-bold text-slate-900">
                          {review.reviewerName || "Reviewer"}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-medium">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-[13px] text-slate-600 leading-relaxed font-medium">
                      {review.comment || review.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Bottom Navigation Menu */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 flex justify-around items-center px-2 py-3 pb-safe z-20 shadow-[0_-4px_24px_-8px_rgba(0,0,0,0.1)]">
        <Link
          to="/student-dashboard"
          className="flex flex-col items-center p-1 group"
        >
          <HomeOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Home
          </span>
        </Link>
        <Link
          to="/student-jobs"
          className="flex flex-col items-center p-1 group"
        >
          <BriefcaseOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Jobs
          </span>
        </Link>
        <Link
          to="/student-skills"
          className="flex flex-col items-center p-1 group"
        >
          <BrainOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Skills
          </span>
        </Link>
        <div className="flex flex-col items-center p-1 relative">
          <UserSolid />
          <span className="text-[10px] font-black text-blue-600">Profile</span>
        </div>
      </div>

      {/* Share Profile Card Modal */}
      {showShareCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
          onClick={() => setShowShareCard(false)}
        >
          <div
            className="max-w-[340px] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              id="profile-card-content"
              className="bg-white rounded-[2rem] shadow-2xl p-6 sm:p-8 flex flex-col items-center text-center relative overflow-hidden"
            >
              <button
                onClick={() => setShowShareCard(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              <div
                className="relative mb-5"
                style={{ width: "96px", height: "96px" }}
              >
                <div className="w-24 h-24 rounded-full p-1 bg-blue-50">
                  <div className="w-full h-full rounded-full overflow-hidden bg-slate-100 flex items-center justify-center">
                    <img
                      src={profile.avatar}
                      crossOrigin="anonymous"
                      alt="Profile"
                      className="w-full h-full object-cover rounded-full"
                      style={{ ObjectFit: "cover" }}
                    />
                  </div>
                </div>
                <div className="absolute bottom-1 right-2 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
              </div>

              <h2
                style={{
                  fontSize: "20px",
                  fontWeight: "800",
                  color: "#0f172a",
                  letterSpacing: "-0.025em",
                  lineHeight: "1.25",
                  margin: 0,
                }}
              >
                {profile.fullName}
              </h2>
              <div
                style={{
                  marginTop: "8px",
                  fontSize: "13px",
                  fontWeight: "bold",
                  color: "#2563eb",
                  backgroundColor: "#eff6ff",
                  padding: "6px 12px",
                  borderRadius: "9999px",
                  display: "inline-block",
                }}
              >
                {profile.department}
              </div>

              <p
                style={{
                  fontSize: "14px",
                  color: "#475569",
                  lineHeight: "1.625",
                  marginTop: "16px",
                  fontWeight: "500",
                  padding: "0 8px",
                  margin: "16px 0 0 0",
                }}
              >
                {profile.bio}
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  marginTop: "20px",
                }}
              >
                {profile.skills?.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    style={{
                      padding: "6px 12px",
                      backgroundColor: "#f8fafc",
                      border: "1px solid #f1f5f9",
                      borderRadius: "9999px",
                      fontSize: "12px",
                      fontWeight: "bold",
                      color: "#475569",
                      display: "inline-block",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <hr
                style={{
                  width: "100%",
                  borderTop: "1px solid #f1f5f9",
                  borderBottom: "none",
                  borderLeft: "none",
                  borderRight: "none",
                  margin: "24px 0",
                }}
              />

              <div
                style={{
                  display: "flex",
                  width: "100%",
                  justifyContent: "space-between",
                  padding: "0 8px",
                  alignItems: "center",
                }}
              >
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "4px",
                      marginBottom: "4px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "17px",
                        fontWeight: "800",
                        color: "#0f172a",
                      }}
                    >
                      4.8
                    </span>
                    <StarIconSolid
                      className="text-yellow-500 w-3.5 h-3.5"
                      style={{ color: "#eab308" }}
                    />
                  </div>
                  <p
                    style={{
                      fontSize: "9px",
                      fontWeight: "bold",
                      color: "#64748b",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      margin: 0,
                    }}
                  >
                    RATING
                  </p>
                </div>
                <div
                  style={{
                    width: "1px",
                    height: "32px",
                    backgroundColor: "#f1f5f9",
                    alignSelf: "center",
                  }}
                ></div>
                <div style={{ textAlign: "center" }}>
                  <p
                    style={{
                      fontSize: "17px",
                      fontWeight: "800",
                      color: "#0f172a",
                      marginBottom: "4px",
                      marginTop: 0,
                    }}
                  >
                    5
                  </p>
                  <p
                    style={{
                      fontSize: "9px",
                      fontWeight: "bold",
                      color: "#64748b",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      margin: 0,
                    }}
                  >
                    SERVICES
                  </p>
                </div>
                <div
                  style={{
                    width: "1px",
                    height: "32px",
                    backgroundColor: "#f1f5f9",
                    alignSelf: "center",
                  }}
                ></div>
                <div style={{ textAlign: "center" }}>
                  <p
                    style={{
                      fontSize: "17px",
                      fontWeight: "800",
                      color: "#0f172a",
                      marginBottom: "4px",
                      marginTop: 0,
                    }}
                  >
                    12
                  </p>
                  <p
                    style={{
                      fontSize: "9px",
                      fontWeight: "bold",
                      color: "#64748b",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      margin: 0,
                    }}
                  >
                    COMPLETED
                  </p>
                </div>
              </div>

              <hr
                style={{
                  width: "100%",
                  borderTop: "1px solid #f1f5f9",
                  borderBottom: "none",
                  borderLeft: "none",
                  borderRight: "none",
                  margin: "24px 0",
                }}
              />

              <button
                onClick={handleShare}
                disabled={isSharing}
                className="w-full bg-[#1A56DB] text-white font-bold py-3.5 rounded-full flex items-center justify-center gap-2 transition-transform active:scale-[0.98] shadow-md shadow-blue-200/50 disabled:opacity-75 disabled:active:scale-100"
              >
                {isSharing ? (
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                ) : (
                  <>
                    Share Profile
                    <ShareIcon className="w-5 h-5 ml-1 text-white" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-6 mt-6">
                <button
                  onClick={handleShare}
                  className="text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <ShareOutlineIcon />
                </button>
                <button
                  onClick={() => alert("Profile bookmarked!")}
                  className="text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <BookmarkOutlineIcon />
                </button>
                <Link
                  to="/student-messages"
                  className="text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <MailOutlineIcon />
                </Link>
              </div>
            </div>

            <p
              className="text-center text-white/80 font-medium text-[13px] mt-4 tracking-wide shadow-sm"
              data-dom-ignore
            >
              Powered by CSM
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentProfile;
