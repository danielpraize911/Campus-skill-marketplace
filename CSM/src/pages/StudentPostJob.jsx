import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Icons
const ArrowLeftIcon = () => (
  <svg
    className="w-5 h-5 text-slate-700"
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

const CloudUploadIcon = () => (
  <svg
    className="w-10 h-10 text-blue-500 mx-auto mb-2"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 1110.233-2.33A4.502 4.502 0 1116.5 19.5"
    />
  </svg>
);

const PlusIcon = () => (
  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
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

function StudentPostJob() {
  const navigate = useNavigate();
  const [showCategorySheet, setShowCategorySheet] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    price: "",
    experienceLevel: "Junior",
    portfolioLink: "",
  });

  const experienceLevels = ["Junior", "Intermediate", "Expert"];

  const handlePublish = (e) => {
    e.preventDefault();

    // Validation
    if (
      !formData.title.trim() ||
      !formData.category ||
      !formData.description.trim() ||
      !formData.price
    ) {
      alert("Please fill in all required fields");
      return;
    }

    setIsPublishing(true);
    setTimeout(() => {
      setIsPublishing(false);
      navigate("/student-skills");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans">
      {/* Back Button Only - Fixed Position */}
      <button
        onClick={() => navigate(-1)}
        className="fixed top-4 left-4 z-50 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all active:scale-95"
        aria-label="Go back"
      >
        <ArrowLeftIcon />
      </button>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto pb-32 pt-12">
        <div className="max-w-2xl mx-auto px-5">
          {/* Title Section */}
          <div className="mb-8">
            <h2 className="text-[28px] font-black text-slate-900 mb-2 tracking-tight">
              Post Your Skill
            </h2>
            <p className="text-[15px] font-medium text-slate-500">
              Share your expertise with the campus community and start earning.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handlePublish} className="space-y-6">
            {/* Skill Title */}
            <div>
              <label className="block text-[14px] font-bold text-slate-800 mb-2">
                Skill Title
              </label>
              <input
                type="text"
                placeholder="e.g., Pro UI/UX Designer"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full bg-white border border-slate-200 px-4 py-4 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-[14px] font-bold text-slate-800 mb-2">
                Category
              </label>
              <button
                type="button"
                onClick={() => setShowCategorySheet(true)}
                className={`w-full flex items-center justify-between px-4 py-4 rounded-2xl border text-[15px] font-medium transition-all bg-white ${
                  formData.category
                    ? "border-blue-400 text-slate-800"
                    : "border-slate-200 text-slate-400"
                }`}
              >
                <span>{formData.category || "Select a category"}</span>
                <ChevronDownIcon />
              </button>

              {/* Category Bottom Sheet */}
              {showCategorySheet && (
                <div
                  className="fixed inset-0 z-50 flex items-end"
                  style={{ backgroundColor: "rgba(15,23,42,0.5)" }}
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
                      <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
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
                            <span className="text-2xl mt-0.5 shrink-0">
                              {cat.emoji}
                            </span>
                            <div className="flex-1 min-w-0">
                              <p
                                className={`text-[15px] font-extrabold tracking-tight ${
                                  isSelected
                                    ? "text-blue-600"
                                    : "text-slate-900"
                                }`}
                              >
                                {cat.label}
                              </p>
                              <p className="text-[12px] text-slate-500 font-medium mt-0.5 leading-snug">
                                {cat.subs}
                              </p>
                            </div>
                            {isSelected && (
                              <svg
                                className="w-5 h-5 text-blue-500 shrink-0 mt-0.5"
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

            {/* Description */}
            <div>
              <label className="block text-[14px] font-bold text-slate-800 mb-2">
                Description
              </label>
              <textarea
                rows={4}
                placeholder="Describe what you offer in detail..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full bg-white border border-slate-200 px-4 py-4 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all resize-none leading-relaxed"
              ></textarea>
            </div>

            {/* Pricing */}
            <div>
              <label className="block text-[14px] font-bold text-slate-800 mb-2">
                Pricing (per hour)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-lg">
                  $
                </span>
                <input
                  type="number"
                  placeholder="0.00"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  className="w-full bg-white border border-slate-200 pl-10 pr-4 py-4 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all"
                />
              </div>
            </div>

            {/* Experience Level */}
            <div>
              <label className="block text-[14px] font-bold text-slate-800 mb-3">
                Experience Level
              </label>
              <div className="flex gap-3">
                {experienceLevels.map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, experienceLevel: level })
                    }
                    className={`flex-1 py-3 px-2 rounded-xl text-sm font-bold transition-all ${
                      formData.experienceLevel === level
                        ? "bg-blue-100 text-blue-700 border-2 border-blue-400"
                        : "bg-white text-slate-600 border-2 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Portfolio Link */}
            <div>
              <label className="block text-[14px] font-bold text-slate-800 mb-2">
                Portfolio Link <span className="text-slate-400 font-medium">(Optional)</span>
              </label>
              <input
                type="url"
                placeholder="https://yourportfolio.com"
                value={formData.portfolioLink}
                onChange={(e) =>
                  setFormData({ ...formData, portfolioLink: e.target.value })
                }
                className="w-full bg-white border border-slate-200 px-4 py-4 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all"
              />
            </div>

            {/* Work Samples Upload */}
            <div>
              <label className="block text-[14px] font-bold text-slate-800 mb-2">
                Work Samples
              </label>
              <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
                <CloudUploadIcon />
                <p className="text-slate-700 font-bold text-sm mb-1">Upload Work Samples</p>
                <p className="text-slate-400 text-xs">PNG, JPG up to 10MB</p>
              </div>
            </div>

            {/* Publish Button */}
            <div className="pt-4 pb-8">
              <button
                type="submit"
                disabled={isPublishing}
                className="w-full bg-[#1A56DB] text-white font-bold text-[16px] py-4 rounded-2xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-75"
              >
                {isPublishing ? (
                  <>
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
                    Publishing...
                  </>
                ) : (
                  "Publish Skill"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default StudentPostJob;
