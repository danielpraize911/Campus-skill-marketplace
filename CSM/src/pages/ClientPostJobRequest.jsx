import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { jobAPI } from "../utils/api";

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

const SKILL_CATEGORIES = [
  {
    emoji: "🎨",
    label: "Design & Creative",
    subs: "Graphic Design, Logo, Flyer, UI/UX",
  },
  {
    emoji: "💻",
    label: "Technology & Programming",
    subs: "Web Dev, Frontend, Backend, Mobile",
  },
  {
    emoji: "📚",
    label: "Academic & Tutoring",
    subs: "Math, Physics, Programming Tutoring",
  },
  {
    emoji: "🛠",
    label: "Technical & Engineering",
    subs: "Electrical, Solar, Plumbing",
  },
  {
    emoji: "👕",
    label: "Fashion & Tailoring",
    subs: "Tailoring, Custom Outfit, Embroidery",
  },
  {
    emoji: "🎥",
    label: "Media & Content",
    subs: "Content Writing, Copywriting, Social Media",
  },
  {
    emoji: "🧹",
    label: "Campus Services",
    subs: "Cleaning, Event Decoration, Makeup",
  },
  {
    emoji: "💼",
    label: "Business & Admin",
    subs: "CV Writing, Business Plan, Data Entry",
  },
  {
    emoji: "✨",
    label: "Other / Not Listed",
    subs: "Something that doesn't fit above",
  },
];

function ClientPostJobRequest() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [showCategorySheet, setShowCategorySheet] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [error, setError] = useState(null);

  const jobToEdit = location.state?.jobToEdit;

  const [formData, setFormData] = useState({
    title: jobToEdit?.title || "",
    category: jobToEdit?.category || "",
    description: jobToEdit?.description || "",
    budget: jobToEdit?.budget?.replace("$", "") || "",
    deadline: jobToEdit?.deadline || "",
    image: jobToEdit?.image || "",
  });

  const handlePostJob = async (e) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.category ||
      !formData.description.trim() ||
      !formData.budget ||
      !formData.deadline
    ) {
      setError("Please fill in all required fields");
      return;
    }

    if (!user?._id && !user?.id) {
      setError("You must be logged in to post a job");
      return;
    }

    setIsPosting(true);
    setError(null);

    try {
      console.log("=== POSTING JOB ===");
      console.log("User:", user);
      console.log("User ID:", user?.id || user?._id);
      console.log("Creating job with data:", formData);

      // Map category to backend enum if needed
      const categoryMap = {
        "Design & Creative": "design",
        "Technology & Programming": "programming",
        "Academic & Tutoring": "tutoring",
        "Technical & Engineering": "data-entry",
        "Fashion & Tailoring": "other",
        "Media & Content": "writing",
        "Campus Services": "other",
        "Business & Admin": "data-entry",
        "Other / Not Listed": "other",
      };

      const jobData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: categoryMap[formData.category] || "other",
        budget: parseFloat(formData.budget) || 0,
        deadline: formData.deadline,
        skillsRequired: [],
        duration: "one-to-two-weeks",
        experienceLevel: "beginner",
      };

      console.log("Sending to API:", jobData);

      const response = await jobAPI.create(jobData);
      console.log("Job created successfully!", response);
      console.log("=== JOB POST SUCCESS ===");

      // Navigate to orders page after successful creation
      navigate("/client-orders", { state: { refreshTime: Date.now() } });
    } catch (err) {
      console.error("=== JOB POST FAILED ===");
      console.error("Full error object:", err);
      console.error("Error message:", err?.message);
      console.error("Error data:", err?.data);
      setError(err?.message || "Failed to create job. Please try again.");
      setIsPosting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans">
      <button
        onClick={() => navigate(-1)}
        className="fixed top-4 left-4 z-50 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all active:scale-95"
        aria-label="Go back"
      >
        <ArrowLeftIcon />
      </button>

      <div className="flex-1 overflow-y-auto pb-32 pt-12">
        <div className="max-w-2xl mx-auto px-5">
          <div className="mb-8">
            <h2 className="text-[28px] font-black text-slate-900 mb-2 tracking-tight">
              {jobToEdit ? "Edit Job" : "Post a Job"}
            </h2>
            <p className="text-[15px] font-medium text-slate-500">
              Find a skilled student to help you with your project.
            </p>
          </div>

          <form onSubmit={handlePostJob} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm font-medium">
                {error}
              </div>
            )}
            <div>
              <label className="block text-[14px] font-bold text-slate-800 mb-2">
                Job Title
              </label>
              <input
                type="text"
                placeholder="e.g., Website Redesign, Logo Design"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full bg-white border border-slate-200 px-4 py-4 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all"
              />
            </div>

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
                    <div className="flex justify-center pt-3 pb-1">
                      <div className="w-10 h-1 bg-slate-200 rounded-full" />
                    </div>
                    <div className="px-5 pt-3 pb-4">
                      <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                        Select Category
                      </h2>
                      <p className="text-sm text-slate-500 font-medium mt-1">
                        Choose the category for your job
                      </p>
                    </div>
                    <div className="overflow-y-auto flex-1 px-4 pb-2 space-y-2">
                      {SKILL_CATEGORIES.map((cat) => (
                        <button
                          key={cat.label}
                          type="button"
                          onClick={() => {
                            setFormData({ ...formData, category: cat.label });
                            setShowCategorySheet(false);
                          }}
                          className={`w-full flex items-start gap-4 px-4 py-4 rounded-2xl text-left transition-all active:scale-[0.98] ${formData.category === cat.label ? "bg-blue-50 border-2 border-blue-400" : "bg-slate-50 border-2 border-transparent hover:bg-slate-100"}`}
                        >
                          <span className="text-2xl mt-0.5 shrink-0">
                            {cat.emoji}
                          </span>
                          <div className="flex-1 min-w-0">
                            <p
                              className={`text-[15px] font-extrabold tracking-tight ${formData.category === cat.label ? "text-blue-600" : "text-slate-900"}`}
                            >
                              {cat.label}
                            </p>
                            <p className="text-[12px] text-slate-500 font-medium mt-0.5 leading-snug">
                              {cat.subs}
                            </p>
                          </div>
                          {formData.category === cat.label && (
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
                      ))}
                    </div>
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
              <label className="block text-[14px] font-bold text-slate-800 mb-2">
                Job Description
              </label>
              <textarea
                rows={4}
                placeholder="Describe what you need help with..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full bg-white border border-slate-200 px-4 py-4 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all resize-none leading-relaxed"
              ></textarea>
            </div>

            <div>
              <label className="block text-[14px] font-bold text-slate-800 mb-2">
                Job Image (Optional)
              </label>
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
                  {formData.image ? (
                    <img
                      src={formData.image}
                      alt="Job preview"
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : (
                    <svg
                      className="w-10 h-10 text-slate-400"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const imageUrl = URL.createObjectURL(file);
                      setFormData({ ...formData, image: imageUrl });
                    }
                  }}
                  className="hidden"
                  id="job-image-upload"
                />
                <label
                  htmlFor="job-image-upload"
                  className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Choose Image
                </label>
              </div>
            </div>

            <div>
              <label className="block text-[14px] font-bold text-slate-800 mb-2">
                Budget ($) - Optional
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-lg">
                  $
                </span>
                <input
                  type="number"
                  placeholder="0.00"
                  value={formData.budget}
                  onChange={(e) =>
                    setFormData({ ...formData, budget: e.target.value })
                  }
                  className="w-full bg-white border border-slate-200 pl-10 pr-4 py-4 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[14px] font-bold text-slate-800 mb-2">
                Deadline
              </label>
              <input
                type="date"
                value={formData.deadline}
                onChange={(e) =>
                  setFormData({ ...formData, deadline: e.target.value })
                }
                className="w-full bg-white border border-slate-200 px-4 py-4 rounded-2xl text-[15px] font-medium text-slate-800 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all"
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div className="pt-4 pb-8">
              <button
                type="submit"
                disabled={isPosting}
                className={`w-full font-bold text-[16px] py-4 rounded-2xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed ${
                  isPosting
                    ? "bg-blue-500"
                    : "bg-[#1A56DB] hover:bg-blue-700 shadow-blue-200"
                }`}
              >
                {isPosting ? (
                  <>
                    <svg
                      className="animate-spin h-6 w-6 text-white"
                      xmlns="http://www.w3.org/2000/svg"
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
                    <span className="font-extrabold">
                      {jobToEdit ? "Updating Job..." : "Posting Job..."}
                    </span>
                  </>
                ) : jobToEdit ? (
                  <>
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
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      />
                    </svg>
                    <span>Update Job</span>
                  </>
                ) : (
                  <>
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
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                    <span>Post Job</span>
                  </>
                )}
              </button>
              <p className="text-center text-xs text-slate-500 mt-3">
                {isPosting
                  ? "Please wait while we process your request..."
                  : "Fill in the details above to post a new job"}
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ClientPostJobRequest;
