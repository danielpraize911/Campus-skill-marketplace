import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { userAPI, jobAPI } from "../utils/api";

// Icons
const SearchIcon = () => (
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
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

const BellIcon = () => (
  <svg
    className="w-6 h-6 text-slate-600 hover:text-slate-800 transition-colors"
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

const ChevronDownIcon = () => (
  <svg
    className="w-4 h-4 text-slate-400"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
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

const PlusIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);

const BriefcaseIcon = () => (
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
      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M12 16h.01M8 16h.01M16 16h.01M20 12V8a2 2 0 00-2-2H6a2 2 0 00-2 2v4m16 0v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8"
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

const SearchSolid = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-blue-600"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path
      fillRule="evenodd"
      d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
      clipRule="evenodd"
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

// Mock data for featured skills
const FEATURED_SKILLS = [
  {
    id: 1,
    title: "Python Tutoring",
    student: "Alex Rivers",
    department: "CS Dept",
    price: "$25/hr",
    rating: 5.0,
    reviews: 48,
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
    avatar: "https://i.pravatar.cc/150?img=11",
  },
  {
    id: 2,
    title: "Graphic Design",
    student: "Maria Chen",
    department: "Design",
    price: "$15/hr",
    rating: 4.9,
    reviews: 102,
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80",
    avatar: "https://i.pravatar.cc/150?img=5",
  },
];

const CATEGORIES = ["Category", "Rating", "Department"];

const TABS = [
  { id: "skills", label: "Skills", icon: SearchIcon },
  { id: "posted", label: "Posted Jobs", icon: BriefcaseIcon },
  { id: "orders", label: "Orders", icon: BriefcaseIcon },
];

function ClientSearch() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();

  const [activeTab, setActiveTab] = useState("skills");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedRating, setSelectedRating] = useState(null);
  const [showFilterSheet, setShowFilterSheet] = useState(null);
  const [postedJobs, setPostedJobs] = useState([]);
  const [orders, setOrders] = useState([]);
  const [students, setStudents] = useState([]);

  // Fetch jobs and students from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("=== FETCHING CLIENT SEARCH DATA ===");
        
        // Fetch all students - use public endpoint
        console.log("Fetching students...");
        const studentsResponse = await userAPI.getByRole("student");
        console.log("Students response:", studentsResponse);
        
        const studentsData = studentsResponse?.data || studentsResponse || [];
        const studentsList = Array.isArray(studentsData) ? studentsData : [];
        console.log("Students list:", studentsList);
        
        setStudents(studentsList.length > 0 ? studentsList : FEATURED_SKILLS);

        // Fetch jobs posted by current client
        const userId = user?._id || user?.id;
        if (userId) {
          console.log("Fetching posted jobs for user:", userId);
          const jobsResponse = await jobAPI.getByClient(userId);
          console.log("Jobs response:", jobsResponse);

          const jobsData = jobsResponse?.data || jobsResponse || [];
          const jobsList = Array.isArray(jobsData) ? jobsData : [];

          console.log("Jobs list:", jobsList);
          console.log("Number of jobs:", jobsList.length);

          setPostedJobs(jobsList);
          setOrders(jobsList);
        }
        console.log("=== END FETCHING CLIENT SEARCH DATA ===");
      } catch (err) {
        console.error("=== FETCH ERROR ===");
        console.error("Full error:", err);
        console.error("Error message:", err?.message);
      }
    };

    if (!authLoading) {
      fetchData();
    }
  }, [user, authLoading]);

  const handleViewProfile = (skill) => {
    navigate("/client-student-profile", { state: { skill } });
  };

  const handlePostJob = () => {
    navigate("/client-post-job-request");
  };

  const handleViewJob = (job) => {
    navigate("/client-job-description", { state: { order: job } });
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Filter skills based on search and filters
  const displaySkills = students.length > 0 ? students : FEATURED_SKILLS;

  const filteredSkills = displaySkills.filter((skill) => {
    const matchesSearch =
      skill.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.firstName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.student?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const departments = [
    ...new Set(displaySkills.map((s) => s.department || "Other")),
  ];
  const ratings = [5, 4, 3];

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans pb-24">
      {/* Header */}
      <div className="bg-white px-5 py-4 flex items-center justify-between border-b border-slate-100 sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center">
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
                d="M12 14l9-5-9-5-9 5 9 5zm0 0v6m0-6l-6.16 3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 006.496-1.576 12.083 12.083 0 01.665-6.479L12 14z"
              />
            </svg>
          </div>
          <span className="text-xl font-bold text-slate-900">
            Campus Marketplace
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/client-notifications"
            className="relative p-2 hover:bg-slate-100 rounded-full transition-colors"
            aria-label="Notifications"
          >
            <BellIcon />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </Link>
        </div>
      </div>

      {/* Tab Navigation - Thinner and sleek */}
      <div className="px-5 pb-3">
        <div className="flex bg-slate-100/80 rounded-xl p-0.5">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-1 rounded-lg text-[12px] font-semibold transition-all ${
                activeTab === tab.id
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <tab.icon />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Skills Tab Content */}
      {activeTab === "skills" && (
        <>
          {/* Search Bar */}
          <div className="px-5 pb-4">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2">
                <SearchIcon />
              </span>
              <input
                type="text"
                placeholder="Search skills, e.g. 'Python Tutoring'"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all"
              />
            </div>
          </div>

          {/* Active Filter Tags */}
          {(selectedDepartment || selectedRating) && (
            <div className="px-5 pb-3 flex gap-2 flex-wrap">
              {selectedDepartment && (
                <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                  {selectedDepartment}
                  <button
                    onClick={() => setSelectedDepartment(null)}
                    className="hover:text-blue-900"
                  >
                    <svg
                      className="w-3 h-3"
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
                </span>
              )}
              {selectedRating && (
                <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">
                  {selectedRating}+ Stars
                  <button
                    onClick={() => setSelectedRating(null)}
                    className="hover:text-yellow-900"
                  >
                    <svg
                      className="w-3 h-3"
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
                </span>
              )}
            </div>
          )}

          {/* Filters */}
          <div className="px-5 pb-4 flex gap-2">
            {/* Category/Department Filter */}
            <div className="relative">
              <button
                onClick={() =>
                  setShowFilterSheet(
                    showFilterSheet === "category" ? null : "category",
                  )
                }
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-[12px] font-semibold transition-all border ${
                  selectedDepartment
                    ? "bg-blue-50 border-blue-200 text-blue-700"
                    : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                Category
                <ChevronDownIcon />
              </button>

              {showFilterSheet === "category" && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowFilterSheet(null)}
                  />
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 py-2 z-50">
                    <button
                      onClick={() => {
                        setSelectedDepartment(null);
                        setShowFilterSheet(null);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 ${!selectedDepartment ? "text-blue-600 font-semibold" : "text-slate-700"}`}
                    >
                      All Categories
                    </button>
                    {departments.map((dept) => (
                      <button
                        key={dept}
                        onClick={() => {
                          setSelectedDepartment(dept);
                          setShowFilterSheet(null);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 ${selectedDepartment === dept ? "text-blue-600 font-semibold" : "text-slate-700"}`}
                      >
                        {dept}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Rating Filter */}
            <div className="relative">
              <button
                onClick={() =>
                  setShowFilterSheet(
                    showFilterSheet === "rating" ? null : "rating",
                  )
                }
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-[12px] font-semibold transition-all border ${
                  selectedRating
                    ? "bg-yellow-50 border-yellow-200 text-yellow-700"
                    : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                Rating
                <ChevronDownIcon />
              </button>

              {showFilterSheet === "rating" && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowFilterSheet(null)}
                  />
                  <div className="absolute top-full left-0 mt-2 w-40 bg-white rounded-xl shadow-lg border border-slate-100 py-2 z-50">
                    <button
                      onClick={() => {
                        setSelectedRating(null);
                        setShowFilterSheet(null);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 ${!selectedRating ? "text-blue-600 font-semibold" : "text-slate-700"}`}
                    >
                      All Ratings
                    </button>
                    {ratings.map((rating) => (
                      <button
                        key={rating}
                        onClick={() => {
                          setSelectedRating(rating);
                          setShowFilterSheet(null);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 flex items-center gap-2 ${selectedRating === rating ? "text-blue-600 font-semibold" : "text-slate-700"}`}
                      >
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className={`w-3 h-3 ${i < rating ? "text-yellow-400" : "text-slate-200"}`}
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <span>& Up</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Department Filter */}
            <div className="relative">
              <button
                onClick={() =>
                  setShowFilterSheet(
                    showFilterSheet === "department" ? null : "department",
                  )
                }
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-[12px] font-semibold transition-all border ${
                  selectedDepartment
                    ? "bg-purple-50 border-purple-200 text-purple-700"
                    : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                Department
                <ChevronDownIcon />
              </button>

              {showFilterSheet === "department" && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowFilterSheet(null)}
                  />
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 py-2 z-50">
                    <button
                      onClick={() => {
                        setSelectedDepartment(null);
                        setShowFilterSheet(null);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 ${!selectedDepartment ? "text-blue-600 font-semibold" : "text-slate-700"}`}
                    >
                      All Departments
                    </button>
                    {departments.map((dept) => (
                      <button
                        key={dept}
                        onClick={() => {
                          setSelectedDepartment(dept);
                          setShowFilterSheet(null);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 ${selectedDepartment === dept ? "text-blue-600 font-semibold" : "text-slate-700"}`}
                      >
                        {dept}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Featured Skills */}
          <div className="flex-1 px-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">
                Featured Skills
              </h2>
              <span className="text-sm text-slate-500 font-medium">
                {filteredSkills.length} skills available
              </span>
            </div>

            <div className="space-y-4">
              {filteredSkills.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-3xl border border-slate-100">
                  <p className="text-slate-500 font-medium">
                    No skills match your filters
                  </p>
                  <button
                    onClick={() => {
                      setSelectedDepartment(null);
                      setSelectedRating(null);
                      setSearchQuery("");
                    }}
                    className="mt-3 text-blue-600 text-sm font-semibold hover:underline"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                filteredSkills.map((skill) => (
                  <div
                    key={skill.id}
                    className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden"
                  >
                    {/* Skill Image */}
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={skill.image}
                        alt={skill.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                        <span className="text-sm font-bold text-slate-900">
                          {skill.price}
                        </span>
                      </div>
                    </div>

                    {/* Skill Info */}
                    <div className="p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <img
                          src={skill.avatar}
                          alt={skill.student}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <p className="text-xs text-slate-500 font-medium">
                            {skill.student} • {skill.department}
                          </p>
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 mb-2">
                        {skill.title}
                      </h3>

                      <div className="flex items-center gap-2 mb-4">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <StarIcon
                              key={i}
                              filled={i < Math.floor(skill.rating)}
                            />
                          ))}
                        </div>
                        <span className="text-sm font-bold text-slate-700">
                          ({skill.reviews})
                        </span>
                      </div>

                      <button
                        onClick={() => handleViewProfile(skill)}
                        className="w-full bg-blue-600 text-white font-bold text-[15px] py-3 rounded-2xl hover:bg-blue-700 transition-colors active:scale-[0.98]"
                      >
                        View Profile
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}

      {/* Posted Jobs Tab Content */}
      {activeTab === "posted" && (
        <div className="flex-1 px-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900">My Posted Jobs</h2>
            <button
              onClick={handlePostJob}
              className="flex items-center gap-1.5 bg-blue-600 text-white px-3 py-2 rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors"
            >
              <PlusIcon />
              Post Job
            </button>
          </div>

          <div className="space-y-3">
            {postedJobs.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-slate-100">
                <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <BriefcaseIcon />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1">
                  No jobs posted yet
                </h3>
                <p className="text-sm text-slate-500 mb-3">
                  Post your first job to find talented students
                </p>
                <button
                  onClick={handlePostJob}
                  className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold text-xs hover:bg-blue-700 transition-colors"
                >
                  Post a Job
                </button>
              </div>
            ) : (
              postedJobs.map((job) => (
                <div
                  key={job._id || job.id}
                  onClick={() => handleViewJob(job)}
                  className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {job.title || job.jobTitle}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {job.category || "N/A"}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        (job.status || "open") === "open"
                          ? "bg-green-100 text-green-700"
                          : (job.status || "open") === "in-progress"
                            ? "bg-blue-100 text-blue-700"
                            : (job.status || "open") === "completed"
                              ? "bg-slate-100 text-slate-700"
                              : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {(job.status || "open").charAt(0).toUpperCase() +
                        (job.status || "open").slice(1).replace("-", " ")}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mb-3 line-clamp-2">
                    {job.description || "No description"}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-sm font-bold text-blue-600">
                      ₦{job.budget || 0}
                    </span>
                    <span className="text-xs text-slate-500">
                      Due {formatDate(job.deadline)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Orders Tab Content */}
      {activeTab === "orders" && (
        <div className="flex-1 px-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900">My Orders</h2>
            <span className="text-sm text-slate-500 font-medium">
              {orders.length} orders
            </span>
          </div>

          <div className="space-y-3">
            {orders.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-slate-100">
                <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <BriefcaseIcon />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1">
                  No orders yet
                </h3>
                <p className="text-sm text-slate-500">
                  Your active and completed orders will appear here
                </p>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order._id || order.id}
                  onClick={() => handleViewJob(order)}
                  className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {order.title || order.jobTitle}
                      </h3>
                      {order.assignedStudent?.firstName ? (
                        <p className="text-xs text-slate-600">
                          Worker: {order.assignedStudent.firstName}{" "}
                          {order.assignedStudent.lastName || ""}
                        </p>
                      ) : (
                        <p className="text-xs text-slate-400">
                          Awaiting applications
                        </p>
                      )}
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        (order.status || "open") === "in-progress"
                          ? "bg-blue-100 text-blue-700"
                          : (order.status || "open") === "completed"
                            ? "bg-green-100 text-green-700"
                            : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {(order.status || "open").charAt(0).toUpperCase() +
                        (order.status || "open").slice(1).replace("-", " ")}
                    </span>
                  </div>

                  {(order.status || "open") !== "completed" && (
                    <div className="mb-3">
                      <div className="flex justify-between mb-1">
                        <span className="text-[10px] font-bold text-slate-500">
                          Progress
                        </span>
                        <span className="text-[10px] font-bold text-slate-600">
                          {(order.status || "open") === "completed"
                            ? 100
                            : (order.status || "open") === "in-progress"
                              ? 65
                              : 0}
                          %
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-1.5">
                        <div
                          className="bg-blue-600 h-1.5 rounded-full transition-all"
                          style={{
                            width: `${(order.status || "open") === "completed" ? 100 : (order.status || "open") === "in-progress" ? 65 : 0}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-sm font-bold text-blue-600">
                      ₦{order.budget || 0}
                    </span>
                    <span className="text-xs text-slate-500">
                      {(order.status || "open") === "completed"
                        ? "Completed"
                        : "Due"}{" "}
                      {formatDate(order.deadline)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 flex justify-around items-center px-2 py-3 pb-safe z-20">
        <Link
          to="/client-dashboard"
          className="flex flex-col items-center p-1 group"
        >
          <HomeOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Home
          </span>
        </Link>
        <Link to="/client-search" className="flex flex-col items-center p-1">
          <SearchSolid />
          <span className="text-[10px] font-bold text-blue-600">Search</span>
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

export default ClientSearch;
