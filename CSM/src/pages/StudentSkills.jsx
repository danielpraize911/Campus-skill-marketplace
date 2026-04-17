import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { userAPI, jobAPI } from "../utils/api";

// Top Nav Icons
const MenuIcon = () => (
  <svg
    className="w-6 h-6 text-slate-700 hover:text-slate-900 cursor-pointer transition-colors"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 6h16M4 12h16M4 18h16"
    />
  </svg>
);
const BellIcon = () => (
  <svg
    className="w-6 h-6 text-slate-600 hover:text-slate-800 cursor-pointer transition-colors"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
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
const BrainSolid = () => (
  <svg
    className="w-6 h-6 mx-auto mb-0.5 text-blue-600"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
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

// Content Icons
const PlusIcon = () => (
  <svg
    className="w-5 h-5 mr-1"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);
const ChevronDownIcon = () => (
  <svg
    className="w-5 h-5 text-slate-400"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);
const PencilIcon = () => (
  <svg
    className="w-4 h-4 text-blue-600 hover:text-blue-800 cursor-pointer transition-colors"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
    />
  </svg>
);
const TrashIcon = () => (
  <svg
    className="w-4 h-4 text-red-500 hover:text-red-700 cursor-pointer transition-colors"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
    />
  </svg>
);
const BrushIcon = () => (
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
      d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
    />
  </svg>
);
const CodeTerminalIcon = () => (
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
      d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>
);
const LanguageIcon = () => (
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
      d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 15h3.498"
    />
  </svg>
);
const ChatBubbleIcon = () => (
  <svg
    className="w-6 h-6 text-white"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
    />
  </svg>
);

// Job Card Icons
const BriefcaseIcon = () => (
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
      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
);

const ClockIcon = () => (
  <svg
    className="w-4 h-4 text-slate-400"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const DollarIcon = () => (
  <svg
    className="w-4 h-4 text-slate-400"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const UsersIcon = () => (
  <svg
    className="w-4 h-4 text-slate-400"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
    />
  </svg>
);

const CloseIcon = () => (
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
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

const ArrowRightIcon = () => (
  <svg
    className="w-5 h-5 text-slate-400"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

const SKILL_CATEGORIES = [
  {
    emoji: "🎨",
    label: "Design & Creative",
    subs: "Graphic Design, Logo, Flyer, UI/UX, Video Editing, Photography",
  },
  {
    emoji: "💻",
    label: "Technology & Programming",
    subs: "Web Dev, Frontend, Backend, Mobile App, WordPress",
  },
  {
    emoji: "📚",
    label: "Academic & Tutoring",
    subs: "Math, Physics, Programming Tutoring, Research Writing",
  },
  {
    emoji: "🛠",
    label: "Technical & Engineering",
    subs: "Electrical, Solar, Plumbing, Electronics Repair",
  },
  {
    emoji: "👕",
    label: "Fashion & Tailoring",
    subs: "Tailoring, Custom Outfit, Clothing Repair, Embroidery",
  },
  {
    emoji: "🎥",
    label: "Media & Content",
    subs: "Content Writing, Copywriting, Social Media, Video Shooting",
  },
  {
    emoji: "🧹",
    label: "Campus Services",
    subs: "Cleaning, Event Decoration, Makeup, Hair Styling",
  },
  {
    emoji: "💼",
    label: "Business & Admin",
    subs: "CV Writing, Business Plan, Virtual Assistance, Data Entry",
  },
  {
    emoji: "✨",
    label: "Other / Not Listed",
    subs: "Something that doesn't fit the above categories",
  },
];

function StudentSkills() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSkillForm, setShowSkillForm] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [deletedCards, setDeletedCards] = useState([]);
  const [deletingId, setDeletingId] = useState(null);
  const [showCategorySheet, setShowCategorySheet] = useState(false);
  const [activeContentTab, setActiveContentTab] = useState("skills"); // "skills" or "posted-jobs"
  const [selectedJob, setSelectedJob] = useState(null);

  // Load posted jobs from localStorage or use defaults
  const { user } = useAuth();
  const [postedJobs, setPostedJobs] = useState([]);
  const [userSkills, setUserSkills] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch user profile for skills
        if (user?._id || user?.id) {
          const userRes = await userAPI.getById(user._id || user.id);
          const profile = userRes?.data || userRes;
          setUserSkills(profile.skills || []);
        }

        // Fetch user's posted jobs
        const jobsRes = await jobAPI.getAll();
        const allJobs = jobsRes?.data?.jobs || [];
        const formatted = allJobs.map((job) => ({
          id: job._id,
          title: job.title,
          category: job.category,
          budget: `₦${job.budget}`,
          deadline: job.deadline || job.dueDate || "No deadline",
          status: job.status,
          description: job.description,
          proposals: job.proposals?.length || 0,
          postedDate: new Date(job.createdAt).toLocaleDateString(),
          skills: job.skills || [],
        }));
        setPostedJobs(formatted);
      } catch (error) {
        console.error("Error fetching skills/jobs:", error);
        setPostedJobs([]);
      }
    };

    if (user) fetchData();
  }, [user]);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    price: "",
    portfolioLink: "",
  });

  const handleAddClick = () => {
    setEditingSkill(null);
    setFormData({
      title: "",
      category: "",
      description: "",
      price: "",
      portfolioLink: "",
    });
    setShowSkillForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleEditClick = (skillData) => {
    setEditingSkill(skillData);
    setFormData(skillData);
    setShowSkillForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveSkill = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSkillForm(false);
    }, 1500);
  };

  const handleDelete = (id) => {
    setDeletingId(id);
    setTimeout(() => {
      setDeletedCards((prev) => [...prev, id]);
      setDeletingId(null);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans mb-20 sm:mb-12">
      {/* Header */}
      <div className="bg-[#F8F9FB] px-5 py-4 flex items-center justify-between sticky top-0 z-10 w-full border-b border-slate-200/60">
        <button
          className="text-slate-900"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <MenuIcon />
        </button>
        <h1 className="text-[19px] font-extrabold text-slate-900 tracking-tight ml-2">
          Marketplace
        </h1>
        <div className="flex-1"></div>
        <div className="flex items-center gap-4">
          <Link to="/student-notifications" className="relative text-slate-900">
            <BellIcon />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-50"></span>
          </Link>
        </div>
      </div>

      <div className="flex-1 w-full max-w-2xl mx-auto px-5 w-full pt-8 pb-24">
        {/* Title Section with Tabs */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight mb-1">
              {activeContentTab === "skills" ? "My Skills" : "My Posted Jobs"}
            </h1>
            <p className="text-[15px] font-medium text-slate-500">
              {activeContentTab === "skills"
                ? "Manage your offerings on campus"
                : "Manage jobs you've posted"}
            </p>
          </div>
          <button
            onClick={() =>
              activeContentTab === "skills"
                ? handleAddClick()
                : navigate("/student-post-job-request")
            }
            className="bg-[#1C4ED8] hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-bold text-sm flex items-center shadow-md shadow-blue-200 transition-all active:scale-95"
          >
            <PlusIcon />{" "}
            {activeContentTab === "skills" ? "Add Skill" : "Post Job"}
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-2 mb-8 border-b border-slate-200">
          <button
            onClick={() => setActiveContentTab("skills")}
            className={`px-4 py-3 font-bold text-sm transition-all border-b-2 ${
              activeContentTab === "skills"
                ? "text-blue-600 border-blue-600"
                : "text-slate-500 border-transparent hover:text-slate-700"
            }`}
          >
            My Skills
          </button>
          <button
            onClick={() => setActiveContentTab("posted-jobs")}
            className={`px-4 py-3 font-bold text-sm transition-all border-b-2 ${
              activeContentTab === "posted-jobs"
                ? "text-blue-600 border-blue-600"
                : "text-slate-500 border-transparent hover:text-slate-700"
            }`}
          >
            Posted Jobs
          </button>
        </div>

        {showSkillForm ? (
          <div className="animate-in slide-in-from-bottom-4 duration-300">
            <div className="mb-6">
              <h2 className="text-[22px] font-black text-slate-900 leading-tight">
                {editingSkill ? "Edit Skill" : "Add New Skill"}
              </h2>
              <p className="text-[14px] font-medium text-slate-500 mt-1">
                List your talent and start earning on campus.
              </p>
            </div>

            <form onSubmit={handleSaveSkill} className="space-y-5">
              <div>
                <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
                  Skill Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Graphic Design, Tutoring, Coding"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full bg-white border border-slate-200 px-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all"
                />
              </div>

              <div>
                {/* Category Picker */}
                <div>
                  <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
                    Category
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowCategorySheet(true)}
                    className={`w-full flex items-center justify-between px-4 py-4 rounded-2xl border text-[15px] font-medium transition-all shadow-sm ${
                      formData.category
                        ? "bg-white border-blue-300 text-slate-800"
                        : "bg-white border-slate-200 text-slate-400"
                    }`}
                  >
                    <span>
                      {formData.category || "— Select a skill category —"}
                    </span>
                    <ChevronDownIcon />
                  </button>
                </div>

                {/* Category Bottom Sheet */}
                {showCategorySheet && (
                  <div
                    className="fixed inset-0 z-50 flex items-end"
                    style={{ backgroundColor: "rgba(15,23,42,0.45)" }}
                    onClick={() => setShowCategorySheet(false)}
                  >
                    <div
                      className="w-full bg-white rounded-t-3xl max-h-[85vh] flex flex-col shadow-2xl"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* Drag Handle */}
                      <div className="flex justify-center pt-3 pb-1">
                        <div className="w-10 h-1 bg-slate-200 rounded-full" />
                      </div>

                      {/* Header */}
                      <div className="px-5 pt-3 pb-4">
                        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                          Select Category
                        </h2>
                        <p className="text-sm text-slate-500 font-medium mt-1">
                          Choose the area that best fits your talent
                        </p>
                      </div>

                      {/* Category List */}
                      <div className="overflow-y-auto flex-1 px-4 pb-2 space-y-2">
                        {SKILL_CATEGORIES.map((cat) => {
                          const isSelected = formData.category === cat.label;
                          return (
                            <button
                              key={cat.label}
                              type="button"
                              onClick={() => {
                                setFormData({
                                  ...formData,
                                  category: cat.label,
                                });
                                setShowCategorySheet(false);
                              }}
                              className={`w-full flex items-start gap-4 px-4 py-4 rounded-2xl text-left transition-all active:scale-[0.98] ${
                                isSelected
                                  ? "bg-blue-50 border-2 border-blue-400"
                                  : "bg-slate-50 border-2 border-transparent hover:bg-slate-100"
                              }`}
                            >
                              <span className="text-2xl mt-0.5 flex-shrink-0">
                                {cat.emoji}
                              </span>
                              <div className="flex-1 min-w-0">
                                <p
                                  className={`text-[15px] font-extrabold tracking-tight ${isSelected ? "text-blue-600" : "text-slate-900"}`}
                                >
                                  {cat.label}
                                </p>
                                <p className="text-[12px] text-slate-500 font-medium mt-0.5 leading-snug">
                                  {cat.subs}
                                </p>
                              </div>
                              {isSelected && (
                                <svg
                                  className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Close Button */}
                      <div className="px-4 py-4 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => setShowCategorySheet(false)}
                          className="w-full py-4 bg-slate-100 text-slate-600 font-bold text-[15px] rounded-2xl hover:bg-slate-200 transition-colors active:scale-[0.98]"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
                  Description
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us more about what you offer..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full bg-white border border-slate-200 px-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all resize-none leading-relaxed"
                ></textarea>
              </div>

              <div>
                <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
                  Price / Rate (₦)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                    $
                  </span>
                  <input
                    type="number"
                    placeholder="25.00"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                    className="w-full bg-white border border-slate-200 pl-8 pr-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
                  Portfolio Link{" "}
                  <span className="text-slate-500 font-medium">(Optional)</span>
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={formData.portfolioLink}
                  onChange={(e) =>
                    setFormData({ ...formData, portfolioLink: e.target.value })
                  }
                  className="w-full bg-white border border-slate-200 px-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all"
                />
              </div>

              <div className="pt-6 space-y-3 pb-8">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full bg-[#1C4ED8] text-white font-bold text-[16px] py-4 rounded-[20px] shadow-sm hover:bg-blue-700 transition-colors active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-75"
                >
                  {isSaving && (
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
                  )}
                  {isSaving ? "Saving..." : "Save Skill"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSkillForm(false)}
                  className="w-full bg-[#E5E7EB] text-[#1C4ED8] font-bold text-[16px] py-4 rounded-[20px] transition-colors active:scale-[0.98]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        ) : activeContentTab === "skills" ? (
          /* Skill Cards */
          <div className="space-y-4">
            {!deletedCards.includes(1) && (
              <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100/80">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-4">
                    <div className="w-[50px] h-[50px] rounded-[18px] bg-[#EEF2FF] flex items-center justify-center flex-shrink-0">
                      <BrushIcon />
                    </div>
                    <div className="pt-0.5">
                      <h3 className="text-[17px] font-bold text-slate-900 mb-1.5 leading-tight">
                        UI/UX Design
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 bg-[#DCFCE7] text-[#166534] text-[11px] font-bold rounded-md">
                          Expert
                        </span>
                        <span className="text-slate-300 text-xs">•</span>
                        <span className="text-blue-600 text-sm font-bold">
                          ₦25/hr
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pt-1">
                    <button
                      onClick={() =>
                        handleEditClick({
                          title: "UI/UX Design",
                          category: "design",
                          price: "25",
                          description: "Figma, Prototyping, Research",
                        })
                      }
                    >
                      <PencilIcon />
                    </button>
                    <button
                      onClick={() => handleDelete(1)}
                      disabled={deletingId === 1}
                      className="disabled:opacity-50"
                    >
                      {deletingId === 1 ? (
                        <svg
                          className="animate-spin h-4 w-4 text-red-500"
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
                        <TrashIcon />
                      )}
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-4 ml-1">
                  <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase">
                    Skills:
                  </span>
                  <span className="text-[13px] font-medium text-slate-600">
                    Figma, Prototyping, Research
                  </span>
                </div>
              </div>
            )}

            {!deletedCards.includes(2) && (
              <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100/80">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-4">
                    <div className="w-[50px] h-[50px] rounded-[18px] bg-[#EEF2FF] flex items-center justify-center flex-shrink-0">
                      <CodeTerminalIcon />
                    </div>
                    <div className="pt-0.5">
                      <h3 className="text-[17px] font-bold text-slate-900 mb-1.5 leading-tight">
                        Python Tutoring
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 bg-[#DBEAFE] text-[#1D4ED8] text-[11px] font-bold rounded-md">
                          Intermediate
                        </span>
                        <span className="text-slate-300 text-xs">•</span>
                        <span className="text-blue-600 text-sm font-bold">
                          ₦15/hr
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pt-1">
                    <button
                      onClick={() =>
                        handleEditClick({
                          title: "Python Tutoring",
                          category: "tech",
                          price: "15",
                          description: "Data Science, Basics, Django",
                        })
                      }
                    >
                      <PencilIcon />
                    </button>
                    <button
                      onClick={() => handleDelete(2)}
                      disabled={deletingId === 2}
                      className="disabled:opacity-50"
                    >
                      {deletingId === 2 ? (
                        <svg
                          className="animate-spin h-4 w-4 text-red-500"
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
                        <TrashIcon />
                      )}
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-4 ml-1">
                  <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase">
                    Skills:
                  </span>
                  <span className="text-[13px] font-medium text-slate-600">
                    Data Science, Basics, Django
                  </span>
                </div>
              </div>
            )}

            {!deletedCards.includes(3) && (
              <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100/80">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-4">
                    <div className="w-[50px] h-[50px] rounded-[18px] bg-[#F1F5F9] flex items-center justify-center flex-shrink-0">
                      <LanguageIcon />
                    </div>
                    <div className="pt-0.5">
                      <h3 className="text-[17px] font-bold text-slate-900 mb-1.5 leading-tight">
                        Spanish Translation
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 bg-[#F1F5F9] text-slate-600 text-[11px] font-bold rounded-md">
                          Native
                        </span>
                        <span className="text-slate-300 text-xs">•</span>
                        <span className="text-blue-600 text-sm font-bold">
                          ₦20/hr
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pt-1">
                    <button
                      onClick={() =>
                        handleEditClick({
                          title: "Spanish Translation",
                          category: "writing",
                          price: "20",
                          description:
                            "Native speaker offering conversational and professional translation.",
                        })
                      }
                    >
                      <PencilIcon />
                    </button>
                    <button
                      onClick={() => handleDelete(3)}
                      disabled={deletingId === 3}
                      className="disabled:opacity-50"
                    >
                      {deletingId === 3 ? (
                        <svg
                          className="animate-spin h-4 w-4 text-red-500"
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
                        <TrashIcon />
                      )}
                    </button>
                  </div>
                </div>
                <div className="mt-4">
                  <span className="px-3 py-1 bg-slate-200/70 text-slate-500 text-[10px] font-black rounded-lg uppercase tracking-wider">
                    Draft
                  </span>
                </div>
              </div>
            )}
          </div>
        ) : activeContentTab === "posted-jobs" ? (
          /* Posted Jobs Section - Improved UI */
          <div className="space-y-4">
            {/* Stats Overview */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-center">
                <p className="text-2xl font-extrabold text-blue-600">
                  {postedJobs.length}
                </p>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1">
                  Total Jobs
                </p>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-center">
                <p className="text-2xl font-extrabold text-green-600">
                  {postedJobs.filter((j) => j.status === "Open").length}
                </p>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1">
                  Open
                </p>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-center">
                <p className="text-2xl font-extrabold text-orange-500">
                  {postedJobs.reduce((acc, j) => acc + (j.proposals || 0), 0)}
                </p>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1">
                  Proposals
                </p>
              </div>
            </div>

            {/* Jobs List */}
            {postedJobs && postedJobs.length > 0 ? (
              <div className="space-y-3">
                {postedJobs.map((job) => (
                  <div
                    key={job.id}
                    onClick={() => setSelectedJob(job)}
                    className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100/80 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer active:scale-[0.98]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={`px-2.5 py-1 text-[10px] font-bold rounded-full uppercase tracking-wide ${
                              job.status === "Open"
                                ? "bg-green-100 text-green-700"
                                : job.status === "In Progress"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {job.status}
                          </span>
                          <span className="text-[11px] text-slate-400 font-medium">
                            Posted {job.postedDate}
                          </span>
                        </div>
                        <h3 className="text-[16px] font-bold text-slate-900 mb-2 leading-tight">
                          {job.title}
                        </h3>
                        <p className="text-slate-500 text-sm line-clamp-2 mb-3">
                          {job.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 text-xs">
                          <span className="flex items-center gap-1 text-slate-600 font-medium">
                            <DollarIcon />
                            {job.budget}
                          </span>
                          <span className="flex items-center gap-1 text-slate-600 font-medium">
                            <ClockIcon />
                            {job.deadline}
                          </span>
                          <span className="flex items-center gap-1 text-slate-600 font-medium">
                            <UsersIcon />
                            {job.proposals} proposals
                          </span>
                        </div>
                        {job.skills && job.skills.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {job.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-md"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="flex-shrink-0 pt-1">
                        <ArrowRightIcon />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BriefcaseIcon />
                </div>
                <p className="text-slate-500 font-medium mb-2">
                  No posted jobs yet
                </p>
                <p className="text-slate-400 text-sm mb-4">
                  Post your first job to find talented students
                </p>
                <button
                  onClick={() => navigate("/student-post-job-request")}
                  className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors"
                >
                  Post a Job
                </button>
              </div>
            )}
          </div>
        ) : null}

        {/* Floating Action Button */}
        <div className="fixed bottom-[104px] right-6 z-20">
          <Link
            to="/student-messages"
            className="w-[58px] h-[58px] bg-[#1C4ED8] text-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgb(28,78,216,0.3)] hover:bg-blue-700 hover:shadow-[0_8px_35px_rgb(28,78,216,0.4)] transition-all active:scale-90 relative"
          >
            <ChatBubbleIcon />
            <span className="absolute top-0 right-0 transform translate-x-1 outline outline-2 outline-[#F8F9FB] -translate-y-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-[10px] font-bold shadow-sm">
              2
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile Bottom Navigation Menu */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 flex justify-around items-center px-2 py-2 pb-safe z-20">
        <Link
          to="/student-dashboard"
          className="flex flex-col items-center p-1.5 group"
        >
          <HomeOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Home
          </span>
        </Link>
        <Link
          to="/student-jobs"
          className="flex flex-col items-center p-1.5 group"
        >
          <BriefcaseOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Jobs
          </span>
        </Link>
        <div className="flex flex-col items-center p-1.5 relative">
          <BrainSolid />
          <span className="text-[10px] font-black text-blue-600 tracking-wide mt-1">
            Skills
          </span>
          <div className="absolute -bottom-1 w-1 h-1 bg-blue-600 rounded-full"></div>
        </div>
        <Link
          to="/student-profile"
          className="flex flex-col items-center p-1.5 group"
        >
          <UserOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Profile
          </span>
        </Link>
      </div>

      {/* Job Detail Modal */}
      {selectedJob && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-end sm:items-center justify-center"
          onClick={() => setSelectedJob(null)}
        >
          <div
            className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white px-5 py-4 border-b border-slate-100 flex items-center justify-between z-10">
              <h2 className="text-lg font-bold text-slate-900">Job Details</h2>
              <button
                onClick={() => setSelectedJob(null)}
                className="p-2 -mr-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <CloseIcon />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5">
              {/* Status Badge */}
              <div className="flex items-center gap-2 mb-4">
                <span
                  className={`px-3 py-1.5 text-xs font-bold rounded-full uppercase tracking-wide ${
                    selectedJob.status === "Open"
                      ? "bg-green-100 text-green-700"
                      : selectedJob.status === "In Progress"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {selectedJob.status}
                </span>
                <span className="text-sm text-slate-400 font-medium">
                  Posted {selectedJob.postedDate}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-slate-900 mb-4 leading-tight">
                {selectedJob.title}
              </h3>

              {/* Key Info Grid */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-slate-50 p-3 rounded-2xl text-center">
                  <p className="text-lg font-extrabold text-blue-600">
                    {selectedJob.budget}
                  </p>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    Budget
                  </p>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl text-center">
                  <p className="text-lg font-extrabold text-slate-700">
                    {selectedJob.deadline}
                  </p>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    Deadline
                  </p>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl text-center">
                  <p className="text-lg font-extrabold text-orange-500">
                    {selectedJob.proposals}
                  </p>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    Proposals
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h4 className="text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                  Description
                </h4>
                <p className="text-slate-600 text-[15px] leading-relaxed">
                  {selectedJob.description}
                </p>
              </div>

              {/* Category */}
              <div className="mb-6">
                <h4 className="text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                  Category
                </h4>
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 font-bold text-sm rounded-xl">
                  {selectedJob.category}
                </span>
              </div>

              {/* Skills Required */}
              {selectedJob.skills && selectedJob.skills.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                    Skills Required
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedJob.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 bg-slate-100 text-slate-700 text-sm font-bold rounded-lg"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button
                  onClick={() => {
                    setSelectedJob(null);
                    navigate("/student-jobs");
                  }}
                  className="flex-1 bg-blue-600 text-white font-bold py-3.5 rounded-2xl hover:bg-blue-700 transition-colors"
                >
                  View Proposals
                </button>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="flex-1 bg-slate-100 text-slate-700 font-bold py-3.5 rounded-2xl hover:bg-slate-200 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Sidebar Menu (Same as dashboard) */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm sm:hidden transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="fixed inset-y-0 left-0 w-[260px] bg-white shadow-xl flex flex-col transform transition-transform"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
              <span className="text-[19px] font-bold text-blue-600 tracking-tight">
                CSM Menu
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-3">
              <nav className="space-y-1 px-3">
                <Link
                  to="/student-skills"
                  className="flex items-center px-4 py-3 bg-blue-50 text-blue-600 font-bold rounded-xl transition"
                >
                  My Skills
                </Link>
                <Link
                  to="/student-jobs"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-4 py-3 text-slate-600 font-medium rounded-xl hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  Request Manager
                </Link>
                <Link
                  to="/student-messages"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-4 py-3 text-slate-600 font-medium rounded-xl hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  Messages
                </Link>
                <Link
                  to="/student-settings"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-4 py-3 text-slate-600 font-medium rounded-xl hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  Account Settings
                </Link>
                <Link
                  to="/student-support"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-4 py-3 text-slate-600 font-medium rounded-xl hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  Support
                </Link>
              </nav>
            </div>
            <div className="p-4 border-t border-slate-100 mb-safe">
              <Link
                to="/login"
                className="flex items-center px-4 py-3 text-red-600 font-bold rounded-xl hover:bg-red-50 transition"
              >
                Logout
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentSkills;
