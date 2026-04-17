import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { userAPI } from "../utils/api";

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
const CameraIcon = () => (
  <svg
    className="w-4 h-4 text-white"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);
const LinkIcon = () => (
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
      d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
    />
  </svg>
);
const LinkedInIcon = () => (
  <svg
    className="w-5 h-5 text-slate-400"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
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
const PlusIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);
const TrashIcon = () => (
  <svg
    className="w-4 h-4 text-red-400"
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

// Bottom Nav Icons
const HomeOutline = () => (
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
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
    />
  </svg>
);
const BriefcaseOutline = () => (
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
      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
);
const BrainOutline = () => (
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

const DEPARTMENTS = [
  {
    emoji: "💻",
    label: "Computer Science",
    sub: "Software, AI, Networks, Cybersecurity",
  },
  {
    emoji: "🎨",
    label: "Design & Media",
    sub: "UI/UX, Graphic Design, Film, Photography",
  },
  {
    emoji: "⚙️",
    label: "Engineering",
    sub: "Mechanical, Electrical, Civil, Chemical",
  },
  {
    emoji: "💼",
    label: "Business Administration",
    sub: "Management, Marketing, Finance, HR",
  },
  {
    emoji: "📡",
    label: "Mass Communication",
    sub: "Journalism, PR, Broadcasting, Advertising",
  },
  {
    emoji: "📚",
    label: "Education",
    sub: "Teaching, Curriculum, Early Childhood",
  },
  { emoji: "⚖️", label: "Law", sub: "Corporate, Human Rights, Criminal Law" },
  {
    emoji: "🏥",
    label: "Medicine",
    sub: "Surgery, Nursing, Pharmacy, Dentistry",
  },
  {
    emoji: "📊",
    label: "Accounting",
    sub: "Auditing, Tax, Financial Reporting",
  },
  {
    emoji: "🏛️",
    label: "Architecture",
    sub: "Urban Planning, Interior, Structural",
  },
  {
    emoji: "🌱",
    label: "Agriculture",
    sub: "Agronomy, Food Science, Animal Science",
  },
  { emoji: "✨", label: "Other", sub: "My department isn't listed above" },
];

const SKILL_OPTIONS = [
  "UI Design",
  "UX Research",
  "Graphic Design",
  "Logo Design",
  "Video Editing",
  "Photography",
  "Motion Graphics",
  "Web Development",
  "React / Frontend",
  "Node / Backend",
  "Mobile Dev",
  "Python",
  "Data Analysis",
  "WordPress",
  "Content Writing",
  "Copywriting",
  "Social Media",
  "CV Writing",
  "Tutoring",
  "Research Writing",
  "Electrical Work",
  "Tailoring",
];

function StudentEditProfile() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showDeptSheet, setShowDeptSheet] = useState(false);
  const fileInputRef = useRef(null);
  const [profileData, setProfileData] = useState(null);

  // Fetch current profile data from API
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        if (!user?.id) {
          navigate("/login");
          return;
        }
        const response = await userAPI.getById(user.id);
        // Extract data from response - backend returns { success: true, data: user }
        const data = response.data || response;
        console.log("=== EDIT PAGE: Fetched profile data ===");
        console.log("Full response:", response);
        console.log("Extracted data:", data);
        console.log("data.firstName:", data.firstName);
        console.log("data.lastName:", data.lastName);
        console.log("data.university:", data.university);
        console.log("data.department:", data.department);
        console.log("data.level:", data.level);
        console.log("=== END FETCH ===");
        setProfileData(data);
        // Initialize form with fetched data
        const initialForm = {
          fullName: (data.firstName || "") + " " + (data.lastName || ""),
          department: data.department || "",
          university: data.university || "",
          level: data.level || "",
          phone: data.phone || "+234 812 345 6789",
          bio: data.bio || "",
          portfolioLink: data.portfolioLink || "",
          linkedinProfile: data.linkedinProfile || "",
          avatar: data.avatar || "",
          skills: [...(data.skills || [])],
          experiences: [...(data.experiences || [])],
          portfolioItems: [...(data.portfolioItems || [])],
        };
        console.log("Initializing form with:", initialForm); // Debug
        setForm(initialForm);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching profile:", error);
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, [user?.id, navigate]);

  const [form, setForm] = useState({
    fullName: "",
    department: "",
    university: "",
    level: "",
    phone: "",
    bio: "",
    portfolioLink: "",
    linkedinProfile: "",
    avatar: "",
    skills: [],
    experiences: [],
    portfolioItems: [],
  });

  const set = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  /* ---------- SKILLS ---------- */
  const toggleSkill = (skill) => {
    setForm((f) => ({
      ...f,
      skills: f.skills.includes(skill)
        ? f.skills.filter((s) => s !== skill)
        : [...f.skills, skill],
    }));
  };

  /* ---------- EXPERIENCE ---------- */
  const addExperience = () =>
    setForm((f) => ({
      ...f,
      experiences: [
        ...f.experiences,
        { id: Date.now(), title: "", period: "", checked: true },
      ],
    }));
  const removeExperience = (id) =>
    setForm((f) => ({
      ...f,
      experiences: f.experiences.filter((e) => e.id !== id),
    }));
  const updateExperience = (id, field, value) =>
    setForm((f) => ({
      ...f,
      experiences: f.experiences.map((e) =>
        e.id === id ? { ...e, [field]: value } : e,
      ),
    }));

  /* ---------- PORTFOLIO ---------- */
  const addPortfolio = () =>
    setForm((f) => ({
      ...f,
      portfolioItems: [
        ...f.portfolioItems,
        { id: Date.now(), title: "", url: "" },
      ],
    }));
  const removePortfolio = (id) =>
    setForm((f) => ({
      ...f,
      portfolioItems: f.portfolioItems.filter((p) => p.id !== id),
    }));
  const updatePortfolio = (id, field, value) =>
    setForm((f) => ({
      ...f,
      portfolioItems: f.portfolioItems.map((p) =>
        p.id === id ? { ...p, [field]: value } : p,
      ),
    }));

  /* ---------- SAVE ---------- */
  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      // Parse full name into first and last name
      const fullNameTrimmed = form.fullName.trim();
      const nameParts = fullNameTrimmed.split(" ");
      const firstName = nameParts[0]?.trim() || "";
      const lastName = nameParts.slice(1).join(" ")?.trim() || "";

      const updateData = {
        firstName: firstName || "",
        lastName: lastName || "",
        department: form.department ? form.department.trim() : "",
        university: form.university ? form.university.trim() : "",
        level: form.level ? form.level.trim() : "",
        phone: form.phone ? form.phone.trim() : "",
        bio: form.bio ? form.bio.trim() : "",
        portfolioLink: form.portfolioLink ? form.portfolioLink.trim() : "",
        linkedinProfile: form.linkedinProfile
          ? form.linkedinProfile.trim()
          : "",
        skills: form.skills || [],
        experiences: form.experiences || [],
        portfolioItems: form.portfolioItems || [],
      };

      console.log("=== SAVING PROFILE ===");
      console.log("Current form state:", form);
      console.log("Parsed updateData:", updateData);
      console.log("updateData.university:", updateData.university);
      console.log("updateData.level:", updateData.level);

      // Send to API
      const response = await userAPI.update(user.id, updateData);
      console.log("=== UPDATE RESPONSE ===");
      console.log("Full response:", response);
      console.log("response.data:", response.data);
      if (response.data) {
        console.log("response.data.university:", response.data.university);
        console.log("response.data.level:", response.data.level);
      }
      console.log("=== END UPDATE ===");

      setIsSaving(false);
      // Navigate with state to trigger refetch
      navigate("/student-profile", { state: { refreshTime: Date.now() } });
    } catch (error) {
      console.error("Error saving profile:", error);
      alert("Failed to save profile. Please try again.");
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F0F4FA] font-sans flex flex-col items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-slate-600 font-medium">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F0F4FA] font-sans flex flex-col pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-[#F0F4FA] z-10 px-5 pt-6 pb-4 flex items-center justify-between">
        <button
          className="p-1 -ml-1 text-slate-800"
          onClick={() => navigate(-1)}
        >
          <ArrowLeftIcon />
        </button>
        <h1 className="text-[17px] font-extrabold text-[#111827] tracking-tight absolute left-1/2 -translate-x-1/2">
          Personal Information
        </h1>
        <div className="w-6" />
      </div>

      <div className="flex-1 max-w-2xl mx-auto w-full px-5 py-2">
        {/* Avatar */}
        <div className="flex flex-col items-center my-6">
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                alert("Photo selection detected! Image upload coming soon.");
              }
            }}
          />
          <div className="relative mb-3">
            <div className="w-28 h-28 rounded-full overflow-hidden ring-4 ring-white shadow-lg">
              <img
                src={form.avatar || "https://i.pravatar.cc/150?img=7"}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-1 right-1 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-md border-2 border-white active:scale-95"
            >
              <CameraIcon />
            </button>
          </div>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-blue-600 text-[14px] font-bold"
          >
            Change Profile Photo
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          {/* ── Full Name ── */}
          <div>
            <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              value={form.fullName}
              onChange={set("fullName")}
              placeholder="Your full name"
              className="w-full bg-white border border-slate-200 px-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
            />
          </div>

          {/* ── University ── */}
          <div>
            <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
              University
            </label>
            <input
              type="text"
              value={form.university || ""}
              onChange={set("university")}
              placeholder="e.g. Federal University Of Kashere"
              className="w-full bg-white border border-slate-200 px-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
            />
          </div>

          <div className="flex gap-4">
            {/* ── Level ── */}
            <div className="flex-1">
              <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
                Level
              </label>
              <input
                type="text"
                value={form.level || ""}
                onChange={set("level")}
                placeholder="e.g. 400 Level"
                className="w-full bg-white border border-slate-200 px-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
              />
            </div>

            {/* ── Department (bottom sheet trigger) ── */}
            <div className="flex-[2]">
              <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
                Department
              </label>
              <button
                type="button"
                onClick={() => setShowDeptSheet(true)}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl border text-[15px] font-medium transition-all shadow-sm ${form.department ? "bg-white border-blue-300 text-slate-800" : "bg-white border-slate-200 text-slate-400"}`}
              >
                <span className="truncate mr-2">
                  {form.department || "— Select —"}
                </span>
                <ChevronDownIcon />
              </button>
            </div>
          </div>

          {/* ── Phone Number ── */}
          <div>
            <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={set("phone")}
              placeholder="+234 XXX XXX XXXX"
              className="w-full bg-white border border-slate-200 px-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
            />
            <p className="text-[12px] text-slate-500 mt-1.5">
              Nigerian phone number format: +234 XXX XXX XXXX
            </p>
          </div>

          {/* ── Bio ── */}
          <div>
            <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
              Bio
            </label>
            <textarea
              rows={4}
              value={form.bio}
              onChange={set("bio")}
              placeholder="Tell people about yourself..."
              className="w-full bg-white border border-slate-200 px-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all resize-none leading-relaxed shadow-sm"
            />
          </div>

          {/* ── Skills Checklist ── */}
          <div>
            <label className="block text-[13px] font-bold text-slate-700 mb-2">
              Skills & Expertise
            </label>
            <p className="text-[12px] text-slate-400 mb-3 font-medium">
              Tap to add or remove skills shown on your profile
            </p>
            <div className="flex flex-wrap gap-2">
              {SKILL_OPTIONS.map((skill) => {
                const active = form.skills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`px-4 py-2 rounded-2xl text-[13px] font-bold transition-all active:scale-95 border-2 ${active ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-200" : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"}`}
                  >
                    {active && <span className="mr-1">✓</span>}
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Experience ── */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-[13px] font-bold text-slate-700">
                Experience
              </label>
              <button
                type="button"
                onClick={addExperience}
                className="flex items-center gap-1 text-[12px] font-bold text-blue-600 hover:text-blue-700"
              >
                <PlusIcon />
                Add
              </button>
            </div>
            <div className="space-y-3">
              {form.experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={exp.checked}
                      onChange={(e) =>
                        updateExperience(exp.id, "checked", e.target.checked)
                      }
                      className="mt-1 w-4 h-4 accent-blue-600 cursor-pointer flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0 space-y-2">
                      <input
                        type="text"
                        value={exp.title}
                        onChange={(e) =>
                          updateExperience(exp.id, "title", e.target.value)
                        }
                        placeholder="Role / Position – Company"
                        className="w-full text-[14px] font-bold text-slate-800 placeholder:text-slate-400 focus:outline-none border-b border-slate-100 pb-1"
                      />
                      <input
                        type="text"
                        value={exp.period}
                        onChange={(e) =>
                          updateExperience(exp.id, "period", e.target.value)
                        }
                        placeholder="e.g. Jun 2023 – Aug 2023"
                        className="w-full text-[12px] text-slate-500 placeholder:text-slate-300 focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeExperience(exp.id)}
                      className="ml-1 flex-shrink-0 mt-0.5"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                </div>
              ))}
              {form.experiences.length === 0 && (
                <p className="text-[13px] text-slate-400 font-medium text-center py-3">
                  No experience added yet
                </p>
              )}
            </div>
          </div>

          {/* ── Portfolio Link ── */}
          <div>
            <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
              Main Portfolio Link
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2">
                <LinkIcon />
              </span>
              <input
                type="url"
                value={form.portfolioLink}
                onChange={set("portfolioLink")}
                placeholder="https://yourportfolio.com"
                className="w-full bg-white border border-slate-200 pl-11 pr-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
              />
            </div>
          </div>

          {/* ── Portfolio Items ── */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-[13px] font-bold text-slate-700">
                Portfolio Projects
              </label>
              <button
                type="button"
                onClick={addPortfolio}
                className="flex items-center gap-1 text-[12px] font-bold text-blue-600 hover:text-blue-700"
              >
                <PlusIcon />
                Add
              </button>
            </div>
            <div className="space-y-3">
              {form.portfolioItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) =>
                        updatePortfolio(item.id, "title", e.target.value)
                      }
                      placeholder="Project title"
                      className="flex-1 text-[14px] font-bold text-slate-800 placeholder:text-slate-400 focus:outline-none border-b border-slate-100 pb-1"
                    />
                    <button
                      type="button"
                      onClick={() => removePortfolio(item.id)}
                    >
                      <TrashIcon />
                    </button>
                  </div>
                  <input
                    type="url"
                    value={item.url}
                    onChange={(e) =>
                      updatePortfolio(item.id, "url", e.target.value)
                    }
                    placeholder="https://..."
                    className="w-full text-[12px] text-blue-500 placeholder:text-slate-300 focus:outline-none"
                  />
                </div>
              ))}
              {form.portfolioItems.length === 0 && (
                <p className="text-[13px] text-slate-400 font-medium text-center py-3">
                  No portfolio projects added yet
                </p>
              )}
            </div>
          </div>

          {/* ── LinkedIn ── */}
          <div>
            <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
              LinkedIn Profile
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2">
                <LinkedInIcon />
              </span>
              <input
                type="url"
                value={form.linkedinProfile}
                onChange={set("linkedinProfile")}
                placeholder="https://linkedin.com/in/yourname"
                className="w-full bg-white border border-slate-200 pl-11 pr-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
              />
            </div>
          </div>

          {/* ── Action Buttons ── */}
          <div className="pt-4 space-y-3 pb-6">
            <button
              type="submit"
              disabled={isSaving}
              className="w-full bg-blue-600 text-white font-bold text-[16px] py-4 rounded-[20px] shadow-md shadow-blue-200 hover:bg-blue-700 transition-colors active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-75"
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
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
              )}
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
            <Link
              to="/student-profile"
              className="block w-full bg-slate-200 text-slate-600 font-bold text-[16px] py-4 rounded-[20px] hover:bg-slate-300 active:scale-[0.98] text-center"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>

      {/* Department Bottom Sheet */}
      {showDeptSheet && (
        <div
          className="fixed inset-0 z-50 flex items-end"
          style={{ backgroundColor: "rgba(15,23,42,0.45)" }}
          onClick={() => setShowDeptSheet(false)}
        >
          <div
            className="w-full bg-white rounded-t-3xl max-h-[85vh] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 bg-slate-200 rounded-full" />
            </div>
            <div className="px-5 pt-3 pb-4">
              <h2 className="text-2xl font-extrabold text-slate-900">
                Select Department
              </h2>
              <p className="text-sm text-slate-500 font-medium mt-1">
                Choose your academic department
              </p>
            </div>
            <div className="overflow-y-auto flex-1 px-4 pb-2 space-y-2">
              {DEPARTMENTS.map((dept) => {
                const isSel = form.department === dept.label;
                return (
                  <button
                    key={dept.label}
                    type="button"
                    onClick={() => {
                      setForm((f) => ({ ...f, department: dept.label }));
                      setShowDeptSheet(false);
                    }}
                    className={`w-full flex items-start gap-4 px-4 py-4 rounded-2xl text-left transition-all active:scale-[0.98] ${isSel ? "bg-blue-50 border-2 border-blue-400" : "bg-slate-50 border-2 border-transparent hover:bg-slate-100"}`}
                  >
                    <span className="text-2xl mt-0.5 flex-shrink-0">
                      {dept.emoji}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-[15px] font-extrabold ${isSel ? "text-blue-600" : "text-slate-900"}`}
                      >
                        {dept.label}
                      </p>
                      <p className="text-[12px] text-slate-500 font-medium mt-0.5 leading-snug">
                        {dept.sub}
                      </p>
                    </div>
                    {isSel && (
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
            <div className="px-4 py-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowDeptSheet(false)}
                className="w-full py-4 bg-slate-100 text-slate-600 font-bold text-[15px] rounded-2xl hover:bg-slate-200 transition-colors active:scale-[0.98]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentEditProfile;
