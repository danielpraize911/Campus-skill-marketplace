import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { jobAPI, userAPI } from "../utils/api";

// Top Nav Icons
const MenuIcon = () => (
  <svg
    className="w-6 h-6 text-slate-700"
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
const SearchIcon = () => (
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
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);
const BellIcon = () => (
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
const BriefcaseSolid = () => (
  <svg
    className="w-6 h-6 mx-auto mb-1 text-blue-600"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      fillRule="evenodd"
      d="M8 7a3 3 0 013-3h2a3 3 0 013 3v1h3a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2v-9a2 2 0 012-2h3V7zm3-1a1 1 0 00-1 1v1h4V7a1 1 0 00-1-1h-2z"
      clipRule="evenodd"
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
const GridIcon = () => (
  <svg
    className="w-4 h-4 mr-1.5"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
    />
  </svg>
);
const PaletteIcon = () => (
  <svg
    className="w-4 h-4 mr-1.5"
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
const AcademicCapIcon = () => (
  <svg
    className="w-4 h-4 mr-1.5"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 14l9-5-9-5-9 5 9 5z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
    />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14v6" />
  </svg>
);
const PenToolIcon = () => (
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
      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
    />
  </svg>
);
const CalculatorIcon = () => (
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
      d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
    />
  </svg>
);
const DocumentTextIcon = () => (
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
      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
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
const PlusIcon = () => (
  <svg
    className="w-7 h-7 text-white"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);
const CheckIcon = () => (
  <svg
    className="w-4 h-4 mr-1.5"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);
const XIcon = () => (
  <svg
    className="w-4 h-4 mr-1.5"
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
const ArrowLeftIcon = () => (
  <svg
    className="w-5 h-5 text-slate-700 hover:text-slate-900 transition-colors"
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
const DocumentArrowUpIcon = () => (
  <svg
    className="w-6 h-6 text-slate-400 mb-2"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
    />
  </svg>
);

function StudentJobs() {
  const [activeTab, setActiveTab] = useState("Jobs");
  const [activeJobsSubTab, setActiveJobsSubTab] = useState("Available");
  const [activeRequestTab, setActiveRequestTab] = useState("Pending");
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedPostedJob, setSelectedPostedJob] = useState(null);
  const [proposalBudget, setProposalBudget] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [exploreView, setExploreView] = useState("list");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [jobRequestNote, setJobRequestNote] = useState("");
  const [jobRequestBudget, setJobRequestBudget] = useState("");
  const [jobRequestDeadline, setJobRequestDeadline] = useState("");
  const [isSendingRequest, setIsSendingRequest] = useState(false);
  const [requestSent, setRequestSent] = useState(false);
  const [loadingProfileId, setLoadingProfileId] = useState(null);
  const [exploreSearch, setExploreSearch] = useState("");
  const [exploreCategory, setExploreCategory] = useState("All");

  // API state
  const { user, loading: authLoading } = useAuth();
  const [availableJobs, setAvailableJobs] = useState([]);
  const [postedJobs, setPostedJobs] = useState([]);
  const [studentSkills, setStudentSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch jobs from API
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);

        // Fetch available jobs
        console.log("Fetching all open jobs...");
        const jobsResponse = await jobAPI.getAll({ status: "open" });
        console.log("Jobs response:", jobsResponse);
        const jobsData = jobsResponse?.data || [];
        console.log("Extracted jobs data:", jobsData);
        setAvailableJobs(Array.isArray(jobsData) ? jobsData : []);

        // Fetch posted jobs by current user
        if (user?._id) {
          console.log("Fetching jobs for user:", user._id);
          const userJobsResponse = await jobAPI.getByUser(user._id);
          console.log("User jobs response:", userJobsResponse);
          const userJobsData = userJobsResponse?.data || [];
          console.log("Extracted user jobs data:", userJobsData);
          setPostedJobs(Array.isArray(userJobsData) ? userJobsData : []);

          // Fetch student skills
          const studentResponse = await userAPI.getById(user._id);
          const studentData = studentResponse?.data || studentResponse;
          if (studentData?.skills) {
            setStudentSkills(studentData.skills);
          }
        } else {
          console.log("No user ID available:", user);
        }

        setError(null);
      } catch (err) {
        console.error("Failed to fetch jobs:", err);
        setError("Failed to load jobs. Please try again.");
        // Fallback to empty arrays
        setAvailableJobs([]);
        setPostedJobs([]);
      } finally {
        setLoading(false);
      }
    };

    if (!authLoading) {
      fetchJobs();
    }
  }, [user?._id, authLoading]);

  // Apply for a job
  const handleApplyJob = async () => {
    if (!selectedJob || !proposalBudget) {
      alert("Please enter a budget");
      return;
    }

    try {
      setIsSubmitting(true);
      await jobAPI.apply(selectedJob._id, {
        budget: parseFloat(proposalBudget),
        coverLetter: "Interested in this project",
      });
      setIsSubmitSuccess(true);
      setTimeout(() => {
        setIsSubmitSuccess(false);
        setSelectedJob(null);
        setProposalBudget("");
      }, 2000);
    } catch (err) {
      console.error("Failed to apply:", err);
      alert("Failed to apply for job");
    } finally {
      setIsSubmitting(false);
    }
  };

  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Categories");

  // Load posted jobs from localStorage
  const loadPostedJobs = () => {
    try {
      const jobs = localStorage.getItem("csm_posted_jobs");
      return jobs ? JSON.parse(jobs) : [];
    } catch (error) {
      console.error("Failed to load posted jobs from localStorage:", error);
      return [];
    }
  };

  const handleSubmitProposal = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitSuccess(true);
      setTimeout(() => {
        // Simulate proposal being accepted — add to the Accepted requests list
        if (selectedJob) {
          const newAcceptedRequest = {
            id: Date.now(),
            title: selectedJob.title,
            client: selectedJob.clientName,
            avatar: selectedJob.avatar,
            price: proposalBudget ? `₦${proposalBudget}` : selectedJob.price,
            description: selectedJob.description,
            image: selectedJob.image,
            category: selectedJob.category,
            deadline: "Mar 25, 2026",
            status: "Accepted",
            deliverables: [
              "As agreed in proposal",
              "3 rounds of revisions",
              "Final source files",
            ],
            requirements: ["As listed in job post"],
          };
          setRequests((prev) => [...prev, newAcceptedRequest]);
        }
        setIsSubmitSuccess(false);
        setProposalBudget("");
        setSelectedJob(null);
        setActiveTab("Requests");
        setActiveRequestTab("Accepted");
      }, 2000);
    }, 1500);
  };

  const [requests, setRequests] = useState([
    {
      id: 1,
      title: "Graphic Design for Startup",
      client: "Alex Rivers",
      avatar: "https://i.pravatar.cc/150?img=5",
      price: "₦250",
      description:
        "Need a professional logo and brand guidelines for a new tech startup. Fast turnaround preferred (within 3 days).",
      status: "Pending",
      role: "seller",
    },
    {
      id: 2,
      title: "Python Data Analysis",
      client: "Sarah Chen",
      avatar: "https://i.pravatar.cc/150?img=9",
      price: "₦180",
      description:
        "Help me clean and visualize a CSV dataset for my e-commerce project. Requires Pandas and Matplotlib knowledge.",
      status: "Pending",
      role: "buyer",
    },
    {
      id: 3,
      title: "Social Media Content",
      client: "Marcus V.",
      avatar: "https://i.pravatar.cc/150?img=11",
      price: "₦400",
      description:
        "Weekly management of Instagram and TikTok posts for a local cafe. Photography skills are a major plus!",
      status: "Accepted",
      role: "seller",
      paid: false,
    },
    {
      id: 4,
      title: "Essay Proofreading",
      client: "Emily R.",
      avatar: "https://i.pravatar.cc/150?img=4",
      price: "₦50",
      description:
        "Need grammatical edits and flow review for my 10-page sociology mid-term paper.",
      status: "Accepted",
      role: "buyer",
      paid: true,
    },
    {
      id: 5,
      title: "Research Paper Formatting",
      client: "David Lee",
      avatar: "https://i.pravatar.cc/150?img=15",
      price: "₦30",
      description:
        "Format a 20-page research paper according to APA 7th edition guidelines. Includes table of contents, citations, and references.",
      status: "Delivered",
      role: "buyer",
      paid: true,
    },
  ]);

  const [loadingId, setLoadingId] = useState(null);
  const [applyingId, setApplyingId] = useState(null);

  const handleAccept = (id) => {
    setLoadingId(id);
    setTimeout(() => {
      // Update status to Accepted and keep in the list
      const acceptedReq = {
        ...requests.find((r) => r.id === id),
        status: "Accepted",
      };
      setRequests(requests.map((req) => (req.id === id ? acceptedReq : req)));
      setLoadingId(null);

      // Switch to Requests tab and Accepted sub-tab to show the accepted job
      setActiveTab("Requests");
      setActiveRequestTab("Accepted");
    }, 800);
  };

  const handleDecline = (id) => {
    setRequests(requests.filter((req) => req.id !== id));
  };

  const handleCancel = (id) => {
    setRequests(requests.filter((req) => req.id !== id));
  };

  useEffect(() => {
    // From StudentJobDescription when a job is completed
    if (location.state?.completedId) {
      setRequests((prev) =>
        prev.map((req) =>
          req.id === location.state.completedId
            ? { ...req, status: "Completed" }
            : req,
        ),
      );
      navigate(location.pathname, { replace: true, state: {} });
    }

    // From StudentPostJobRequest when a new job is posted
    if (location.state?.fromPost) {
      setActiveTab("Jobs");
      setActiveJobsSubTab("Posted");
      setPostedJobs(loadPostedJobs()); // Reload from localStorage
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, navigate, location.pathname]);

  // Sync with localStorage when component mounts (for cross-page sync)
  useEffect(() => {
    const handleStorageChange = () => {
      setPostedJobs(loadPostedJobs());
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleDeletePostedJob = (jobId) => {
    const updatedJobs = postedJobs.filter((job) => job.id !== jobId);
    setPostedJobs(updatedJobs);
    localStorage.setItem("csm_posted_jobs", JSON.stringify(updatedJobs));
    setSelectedPostedJob(null); // Close the modal
  };

  const filteredRequests = requests.filter((req) => {
    if (activeRequestTab === "Accepted") {
      return req.status === "Accepted" || req.status === "Delivered";
    }
    return req.status === activeRequestTab;
  });

  const filteredExploreJobs = availableJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.clientName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      exploreCategory === "All" ||
      job.category === exploreCategory.toUpperCase();
    return matchesSearch && matchesCategory;
  });

  const exploreCategories = [
    "All",
    "Tutoring",
    "Design",
    "Writing",
    "Language",
    "Photography",
    "Data",
  ];
  const filteredSkills = studentSkills.filter((s) => {
    const matchesSearch =
      exploreSearch === "" ||
      s.skill.toLowerCase().includes(exploreSearch.toLowerCase()) ||
      s.name.toLowerCase().includes(exploreSearch.toLowerCase()) ||
      s.department.toLowerCase().includes(exploreSearch.toLowerCase());
    const catSkills = {
      Tutoring: ["Python Tutoring"],
      Design: ["Graphic Design"],
      Writing: ["Essay Proofreading"],
      Language: ["Spanish Lessons"],
      Photography: ["Event Photography"],
      Data: ["Excel & Data Analysis"],
    };
    const matchesCat =
      exploreCategory === "All" ||
      (catSkills[exploreCategory] &&
        catSkills[exploreCategory].includes(s.skill));
    return matchesSearch && matchesCat;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans mb-20 sm:mb-12">
      {/* Header */}
      {selectedJob ? (
        <div className="bg-slate-50 px-5 pt-6 pb-4 flex items-center justify-between sticky top-0 z-10 w-full">
          <button
            onClick={() => setSelectedJob(null)}
            className="p-1 -ml-1 text-slate-900"
          >
            <ArrowLeftIcon />
          </button>
          <h1 className="text-[17px] font-extrabold text-slate-900 tracking-tight absolute left-1/2 -translate-x-1/2">
            Submit Proposal
          </h1>
          <div className="w-6"></div>
        </div>
      ) : selectedPostedJob ? (
        <div className="bg-slate-50 px-5 pt-6 pb-4 flex items-center justify-between sticky top-0 z-10 w-full">
          <button
            onClick={() => setSelectedPostedJob(null)}
            className="p-1 -ml-1 text-slate-900"
          >
            <ArrowLeftIcon />
          </button>
          <h1 className="text-[17px] font-extrabold text-slate-900 tracking-tight absolute left-1/2 -translate-x-1/2">
            Job Details
          </h1>
          <div className="w-6"></div>
        </div>
      ) : activeTab === "Explore" && exploreView === "profile" ? (
        <div className="bg-white px-5 pt-6 pb-4 flex items-center justify-between sticky top-0 z-10 w-full border-b border-slate-100">
          <button
            onClick={() => setExploreView("list")}
            className="p-1 -ml-1 text-slate-900"
          >
            <ArrowLeftIcon />
          </button>
          <h1 className="text-[17px] font-extrabold text-slate-900 tracking-tight absolute left-1/2 -translate-x-1/2">
            Student Profile
          </h1>
          <button className="p-1 -mr-1 text-slate-600">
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
                d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
              />
            </svg>
          </button>
        </div>
      ) : activeTab === "Explore" && exploreView === "sendRequest" ? (
        <div className="bg-white px-5 pt-6 pb-4 flex items-center justify-between sticky top-0 z-10 w-full border-b border-slate-100">
          <button
            onClick={() => setExploreView("profile")}
            className="p-1 -ml-1 text-slate-900"
          >
            <ArrowLeftIcon />
          </button>
          <h1 className="text-[17px] font-extrabold text-slate-900 tracking-tight absolute left-1/2 -translate-x-1/2">
            Send Job Request
          </h1>
          <div className="w-6"></div>
        </div>
      ) : (
        <div className="bg-slate-50 px-5 pt-6 pb-4 flex items-center justify-between sticky top-0 z-10 w-full">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="text-slate-900"
          >
            <MenuIcon />
          </button>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Jobs
          </h1>
          <div className="flex items-center gap-4">
            <Link
              to="/student-notifications"
              className="relative text-slate-900"
            >
              <BellIcon />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-slate-50"></span>
            </Link>
          </div>
        </div>
      )}

      {/* Main Tabs */}
      {!selectedJob &&
        !selectedPostedJob &&
        !(activeTab === "Explore" && exploreView !== "list") && (
          <div className="flex px-4 border-b border-slate-200 bg-slate-50 sticky top-[72px] z-10 w-full">
            <button
              onClick={() => {
                setActiveTab("Jobs");
                setActiveJobsSubTab("Available");
              }}
              className={`flex-1 py-3 text-center text-sm font-bold transition-colors ${activeTab === "Jobs" ? "text-blue-600 border-b-2 border-blue-600" : "text-slate-500 hover:text-slate-700"}`}
            >
              Jobs
            </button>
            <button
              onClick={() => {
                setActiveTab("Explore");
                setExploreView("list");
              }}
              className={`flex-1 py-3 text-center text-sm font-bold transition-colors ${activeTab === "Explore" ? "text-blue-600 border-b-2 border-blue-600" : "text-slate-500 hover:text-slate-700"}`}
            >
              Explore
            </button>
            <button
              onClick={() => setActiveTab("Requests")}
              className={`flex-1 py-3 text-center text-sm font-bold transition-colors ${activeTab === "Requests" ? "text-blue-600 border-b-2 border-blue-600" : "text-slate-500 hover:text-slate-700"}`}
            >
              Requests
            </button>
          </div>
        )}

      {/* Jobs Sub-tabs (Available/Posted) */}
      {!selectedJob && !selectedPostedJob && activeTab === "Jobs" && (
        <div className="flex px-4 gap-2 bg-slate-50 sticky top-[117px] z-9 w-full py-3 border-b border-slate-200">
          <button
            onClick={() => setActiveJobsSubTab("Available")}
            className={`px-4 py-2 text-sm font-bold rounded-full transition-colors ${
              activeJobsSubTab === "Available"
                ? "bg-blue-600 text-white"
                : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900"
            }`}
          >
            Available
          </button>
          <button
            onClick={() => setActiveJobsSubTab("Posted")}
            className={`px-4 py-2 text-sm font-bold rounded-full transition-colors flex items-center gap-2 ${
              activeJobsSubTab === "Posted"
                ? "bg-blue-600 text-white"
                : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900"
            }`}
          >
            Posted
            {postedJobs.length > 0 && (
              <span
                className={`text-xs font-black px-2 py-0.5 rounded-full ${activeJobsSubTab === "Posted" ? "bg-blue-700" : "bg-slate-100 text-slate-700"}`}
              >
                {postedJobs.length}
              </span>
            )}
          </button>
        </div>
      )}

      <div className="flex-1 w-full max-w-2xl mx-auto px-4 sm:px-6">
        {!selectedJob &&
          !selectedPostedJob &&
          activeTab === "Jobs" &&
          activeJobsSubTab === "Available" && (
            <div className="pt-6 pb-24 space-y-6">
              {/* Search Input */}
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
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
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </span>
                <input
                  type="text"
                  placeholder="Search for jobs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-100 shadow-sm rounded-2xl text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all text-slate-600 placeholder:text-slate-400 font-medium"
                />
              </div>

              {/* Categories */}
              <div className="flex overflow-x-auto gap-3 pb-2 -mx-4 px-4 scrollbar-hide">
                <button
                  onClick={() => setActiveCategory("All Categories")}
                  className={`flex items-center whitespace-nowrap px-4 py-2.5 rounded-full text-sm font-bold flex-shrink-0 transition-transform active:scale-95 ${activeCategory === "All Categories" ? "bg-blue-600 text-white shadow-sm" : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900"}`}
                >
                  <GridIcon /> All Categories
                </button>
                <button
                  onClick={() => setActiveCategory("Design & Creative")}
                  className={`flex items-center whitespace-nowrap px-4 py-2.5 rounded-full text-sm font-bold flex-shrink-0 transition-transform active:scale-95 ${activeCategory === "Design & Creative" ? "bg-blue-600 text-white shadow-sm" : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900"}`}
                >
                  <PaletteIcon /> Design
                </button>
                <button
                  onClick={() => setActiveCategory("Tutoring")}
                  className={`flex items-center whitespace-nowrap px-4 py-2.5 rounded-full text-sm font-bold flex-shrink-0 transition-transform active:scale-95 ${activeCategory === "Tutoring" ? "bg-blue-600 text-white shadow-sm" : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900"}`}
                >
                  <AcademicCapIcon /> Tutoring
                </button>
                <button
                  onClick={() => setActiveCategory("Writing")}
                  className={`flex items-center whitespace-nowrap px-4 py-2.5 rounded-full text-sm font-bold flex-shrink-0 transition-transform active:scale-95 ${activeCategory === "Writing" ? "bg-blue-600 text-white shadow-sm" : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900"}`}
                >
                  <DocumentTextIcon /> Writing
                </button>
              </div>

              {/* Subheader */}
              <div className="flex items-center justify-between pt-2">
                <h2 className="text-sm font-extrabold text-slate-500 tracking-wider">
                  JOBS AVAILABLE
                </h2>
                <button className="text-sm font-bold text-blue-600 flex items-center gap-1 hover:text-blue-700">
                  Sort by: Latest
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </div>

              {/* Job Cards */}
              <div className="space-y-6">
                {filteredExploreJobs.length === 0 ? (
                  <div className="text-center py-10">
                    <p className="text-slate-500 font-medium">
                      No jobs found matching your criteria.
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        setActiveCategory("All Categories");
                      }}
                      className="mt-3 text-blue-600 font-bold hover:underline"
                    >
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  filteredExploreJobs.map((job) => (
                    <div
                      key={job.id}
                      className="bg-white rounded-[24px] shadow-sm border border-slate-100 overflow-hidden transform hover:-translate-y-1 transition duration-300"
                    >
                      {/* Top Image with Price Badge */}
                      <div className="relative h-44 w-full bg-slate-200">
                        <img
                          src={job.image}
                          alt={job.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 right-4 bg-white text-blue-600 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                          {job.price}
                        </div>
                      </div>

                      <div className="p-5 pt-4">
                        {/* Profile Info */}
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-6 h-6 rounded-full overflow-hidden bg-slate-200 flex-shrink-0">
                            <img
                              src={job.avatar}
                              alt="Avatar"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <p className="text-sm font-medium text-slate-600">
                            {job.clientName} <span className="mx-1">•</span>{" "}
                            {job.department}
                          </p>
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-extrabold text-slate-900 leading-tight mb-2">
                          {job.title}
                        </h3>

                        {/* Rating */}
                        <div className="flex items-center gap-1.5 mb-5">
                          <div className="flex -space-x-0.5">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`w-4 h-4 ${i < job.rating ? "text-yellow-400" : "text-slate-200"}`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                          <span className="text-[13px] font-medium text-slate-500">
                            ({job.reviews})
                          </span>
                        </div>

                        {/* Button */}
                        <button
                          onClick={() => {
                            setApplyingId(job.id);
                            setTimeout(() => {
                              setSelectedJob(job);
                              setApplyingId(null);
                            }, 800);
                          }}
                          disabled={applyingId === job.id}
                          className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#1C4ED8] hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-sm active:scale-[0.98] disabled:opacity-75"
                        >
                          {applyingId === job.id ? (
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
                          ) : null}
                          {applyingId === job.id ? "Loading..." : "View Job"}
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Floating Action Button - Post a Job */}
              <div className="fixed bottom-24 right-5 z-20">
                <Link
                  to="/student-post-job-request"
                  className="w-14 h-14 bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-700 transition-transform active:scale-90 relative"
                  title="Post a Job"
                >
                  <PlusIcon />
                </Link>
              </div>
            </div>
          )}

        {!selectedJob &&
          !selectedPostedJob &&
          activeTab === "Jobs" &&
          activeJobsSubTab === "Posted" && (
            <div className="pt-6 pb-24 space-y-6">
              {/* Posted Jobs Header */}
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-slate-500 tracking-wider">
                  YOUR POSTED JOBS
                </h2>
                <span className="text-sm font-bold text-slate-400">
                  {postedJobs.length} job{postedJobs.length !== 1 ? "s" : ""}
                </span>
              </div>

              {/* Posted Jobs Cards */}
              <div className="space-y-4">
                {postedJobs.length === 0 ? (
                  <div className="text-center py-16 bg-white rounded-3xl border-2 border-dashed border-slate-200">
                    <div className="text-5xl mb-4">📋</div>
                    <p className="text-slate-600 font-bold text-lg mb-2">
                      No posted jobs yet
                    </p>
                    <p className="text-slate-400 text-sm font-medium mb-6">
                      Start by posting your first job to find someone to help
                    </p>
                    <Link
                      to="/student-post-job-request"
                      className="inline-block px-8 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-colors"
                    >
                      Post a Job
                    </Link>
                  </div>
                ) : (
                  postedJobs.map((job) => (
                    <div
                      key={job.id}
                      onClick={() => setSelectedPostedJob(job)}
                      className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md hover:border-blue-200 transition-all cursor-pointer transform hover:-translate-y-0.5"
                    >
                      {job.image && (
                        <div className="h-32 w-full bg-slate-200">
                          <img
                            src={job.image}
                            alt={job.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="p-5">
                        {/* Status Badge */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-lg font-extrabold text-slate-900 mb-1.5">
                              {job.title}
                            </h3>
                            <p className="text-sm text-slate-600 font-medium">
                              {job.category}
                            </p>
                          </div>
                          <span
                            className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold ${
                              job.status === "Open"
                                ? "bg-green-100 text-green-700"
                                : job.status === "In Progress"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {job.status}
                          </span>
                        </div>

                        {/* Job Details Grid */}
                        <p className="text-sm text-slate-600 font-medium mb-4 line-clamp-2">
                          {job.description}
                        </p>

                        {/* Meta Info */}
                        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100">
                          <div>
                            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                              Budget
                            </p>
                            <p className="text-lg font-black text-blue-600 mt-0.5">
                              ${job.budget}
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                              Deadline
                            </p>
                            <p className="text-sm font-bold text-slate-800 mt-0.5">
                              {job.deadline}
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                              Posted
                            </p>
                            <p className="text-sm font-bold text-slate-800 mt-0.5">
                              {job.postedDate}
                            </p>
                          </div>
                        </div>

                        {/* Click indicator */}
                        <div className="mt-4 flex items-center justify-center text-blue-600 font-bold text-sm">
                          View Details →
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Floating Action Button */}
              <div className="fixed bottom-24 right-5 z-20">
                <Link
                  to="/student-post-job-request"
                  className="w-14 h-14 bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-700 transition-transform active:scale-90 relative"
                  title="Post a Job"
                >
                  <PlusIcon />
                </Link>
              </div>
            </div>
          )}

        {/* Posted Job Details Modal */}
        {selectedPostedJob && !selectedJob && (
          <div className="pt-2 pb-32 space-y-6 animate-in fade-in duration-300">
            {/* Header with Back Button */}
            <div className="flex items-center gap-4 mb-2">
              <button
                onClick={() => setSelectedPostedJob(null)}
                className="p-1 -ml-1 text-slate-900"
              >
                <ArrowLeftIcon />
              </button>
              <h1 className="text-[17px] font-extrabold text-slate-900 tracking-tight">
                Job Details
              </h1>
            </div>

            {/* Job Detail Card */}
            <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-3xl overflow-hidden shadow-md border border-blue-100">
              {selectedPostedJob.image ? (
                <div className="relative h-48 w-full">
                  <img
                    src={selectedPostedJob.image}
                    alt={selectedPostedJob.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                    <div>
                      <h2 className="text-2xl font-black text-white mb-1 tracking-tight">
                        {selectedPostedJob.title}
                      </h2>
                      <p className="text-blue-100 font-medium text-sm">
                        {selectedPostedJob.category}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                  <h2 className="text-2xl font-black mb-2 tracking-tight">
                    {selectedPostedJob.title}
                  </h2>
                  <p className="text-blue-100 font-medium text-sm">
                    {selectedPostedJob.category}
                  </p>
                </div>
              )}

              <div className="p-6">
                <div className="mb-6">
                  <p className="text-[13px] font-black text-slate-500 uppercase tracking-widest mb-2">
                    Description
                  </p>
                  <p className="text-[15px] font-medium text-slate-700 leading-relaxed">
                    {selectedPostedJob.description}
                  </p>
                </div>

                {/* Job Details Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white rounded-2xl p-4 border border-slate-100">
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1">
                      Budget
                    </p>
                    <p className="text-2xl font-black text-blue-600">
                      ${selectedPostedJob.budget}
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl p-4 border border-slate-100">
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1">
                      Deadline
                    </p>
                    <p className="text-lg font-bold text-slate-800">
                      {selectedPostedJob.deadline}
                    </p>
                  </div>
                </div>

                {/* Status Section */}
                <div className="bg-white rounded-2xl p-4 border border-slate-100 mb-6">
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-2">
                    Current Status
                  </p>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-bold ${
                        selectedPostedJob.status === "Open"
                          ? "bg-green-100 text-green-700"
                          : selectedPostedJob.status === "In Progress"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {selectedPostedJob.status}
                    </span>
                    <p className="text-sm text-slate-600 font-medium">
                      Posted on {selectedPostedJob.postedDate}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={() => {
                      navigate("/student-post-job-request", {
                        state: { jobToEdit: selectedPostedJob },
                      });
                    }}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-colors active:scale-[0.98]"
                  >
                    Edit Job Posting
                  </button>
                  <button
                    onClick={() => handleDeletePostedJob(selectedPostedJob.id)}
                    className="w-full bg-red-50 hover:bg-red-100 text-red-600 font-bold py-4 rounded-2xl transition-colors active:scale-[0.98]"
                  >
                    Delete Job
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedJob && (
          <div className="pt-2 pb-32 space-y-6 animate-in fade-in duration-300">
            {/* Job Detail Card */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
              <div className="h-40 w-full bg-slate-200">
                <img
                  src={selectedJob.image}
                  alt="Job Context"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <span className="inline-block px-2.5 py-1 bg-[#EEF2FF] text-[#1C4ED8] text-[10px] font-extrabold rounded-md uppercase tracking-widest mb-3">
                  {selectedJob.category}
                </span>
                <h2 className="text-lg font-black text-slate-900 leading-tight mb-2.5 tracking-tight">
                  {selectedJob.title}
                </h2>
                <p className="text-[14px] font-medium text-slate-600 leading-relaxed">
                  {selectedJob.description}
                </p>
              </div>
            </div>

            {/* Form Sections */}
            <div className="space-y-5">
              <div>
                <h3 className="text-[15px] font-extrabold text-slate-900 mb-2.5 tracking-tight px-1">
                  Your Pitch
                </h3>
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-1 relative hover:border-blue-300 transition-colors group focus-within:border-blue-600">
                  <textarea
                    rows={4}
                    className="w-full bg-transparent p-3 text-[15px] focus:outline-none focus:ring-0 text-slate-700 placeholder:text-slate-400 font-medium resize-none leading-relaxed"
                    placeholder="Why should the client hire you? Share your experience, relevant campus projects, and skills..."
                  />
                </div>
              </div>

              <div>
                <h3 className="text-[15px] font-extrabold text-slate-900 mb-2.5 tracking-tight px-1">
                  Proposed Budget
                </h3>
                <div className="bg-white rounded-[14px] shadow-sm border border-slate-100 px-4 py-3.5 flex items-center gap-2 hover:border-blue-300 transition-colors focus-within:border-blue-600">
                  <span className="text-slate-400 font-bold">$</span>
                  <input
                    type="number"
                    min="0"
                    placeholder="0.00"
                    value={proposalBudget}
                    onChange={(e) => setProposalBudget(e.target.value)}
                    className="w-full bg-transparent text-[15px] focus:outline-none text-slate-700 font-bold placeholder:text-slate-400"
                  />
                </div>
                <p className="text-[10px] font-bold text-slate-500 px-2 mt-2">
                  Excludes service fee
                </p>
              </div>

              <div>
                <h3 className="text-[15px] font-extrabold text-slate-900 mb-2.5 tracking-tight px-1">
                  Estimated Completion
                </h3>
                <div className="bg-white rounded-[14px] shadow-sm border border-slate-100 px-4 py-3.5 flex items-center gap-3 hover:border-blue-300 transition-colors focus-within:border-blue-600">
                  <span className="text-slate-400">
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
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </span>
                  <input
                    type="date"
                    className="w-full bg-transparent text-[15px] focus:outline-none text-slate-700 font-bold placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div>
                <h3 className="text-[15px] font-extrabold text-slate-900 mb-2.5 tracking-tight px-1">
                  Attachments (Optional)
                </h3>
                <button
                  onClick={() => alert("File upload coming soon!")}
                  className="w-full bg-white rounded-3xl shadow-sm border-2 border-dashed border-slate-200 p-8 flex flex-col items-center justify-center group hover:border-blue-300 hover:bg-[#EEF2FF] transition-colors cursor-pointer"
                >
                  <DocumentArrowUpIcon />
                  <p className="text-[13px] font-medium text-slate-600 mb-4 group-hover:text-slate-900 mt-1">
                    Upload portfolio or case studies
                  </p>
                  <span className="px-5 py-2 rounded-full border border-blue-600 text-blue-600 text-xs font-bold bg-white group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    Choose Files
                  </span>
                </button>
              </div>
            </div>

            {/* Sticky Subfooter for Submit */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#F8F9FB] border-t border-slate-200/60 p-5 z-40 pb-[80px] sm:pb-5">
              <div className="flex justify-between items-end mb-4 max-w-2xl mx-auto px-1">
                <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">
                    PLATFORM FEE (5%)
                  </p>
                  <p className="text-[14px] font-extrabold text-slate-900">
                    -$
                    {proposalBudget
                      ? (parseFloat(proposalBudget) * 0.05).toFixed(2)
                      : "0.00"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">
                    YOU'LL RECEIVE
                  </p>
                  <p className="text-[19px] font-black text-[#1C4ED8]">
                    $
                    {proposalBudget
                      ? (parseFloat(proposalBudget) * 0.95).toFixed(2)
                      : "0.00"}
                  </p>
                </div>
              </div>
              <div className="max-w-2xl mx-auto">
                <button
                  onClick={handleSubmitProposal}
                  disabled={isSubmitting || isSubmitSuccess}
                  className={`w-full py-4 text-white font-bold text-[15px] rounded-2xl transition-all active:scale-[0.98] mb-3 flex items-center justify-center gap-2 ${
                    isSubmitSuccess
                      ? "bg-green-600 shadow-[0_4px_14px_0_rgb(22,163,74,0.39)]"
                      : isSubmitting
                        ? "bg-blue-400 cursor-not-allowed"
                        : "bg-[#1C4ED8] hover:bg-blue-700 shadow-[0_4px_14px_0_rgb(0,118,255,0.39)]"
                  }`}
                >
                  {isSubmitting && (
                    <svg
                      className="animate-spin -ml-1 mr-1 h-5 w-5 text-white"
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
                  {isSubmitSuccess && <CheckIcon />}
                  {isSubmitSuccess
                    ? "Completed"
                    : isSubmitting
                      ? "Submitting..."
                      : "Submit Proposal"}
                </button>
                <p className="text-[10px] font-medium text-slate-400 text-center leading-relaxed max-w-[300px] mx-auto">
                  By submitting, you agree to the Student Marketplace Terms of
                  Service and Code of Conduct.
                </p>
              </div>
            </div>
          </div>
        )}

        {!selectedJob && activeTab === "Requests" && (
          <div className="pt-6 pb-24 space-y-6">
            {/* Sub-tabs */}
            <div className="bg-slate-100/70 p-1.5 rounded-2xl flex">
              <button
                onClick={() => setActiveRequestTab("Pending")}
                className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all ${activeRequestTab === "Pending" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
              >
                Pending
              </button>
              <button
                onClick={() => setActiveRequestTab("Accepted")}
                className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all ${activeRequestTab === "Accepted" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
              >
                Accepted
              </button>
              <button
                onClick={() => setActiveRequestTab("Completed")}
                className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all ${activeRequestTab === "Completed" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
              >
                Completed
              </button>
            </div>

            {/* Request Cards */}
            <div className="space-y-4">
              {filteredRequests.length === 0 ? (
                <div className="text-center py-10 bg-white rounded-3xl border border-slate-100 shadow-sm">
                  <p className="text-slate-500 font-medium">
                    No {activeRequestTab.toLowerCase()} requests.
                  </p>
                </div>
              ) : (
                filteredRequests.map((req) => (
                  <div
                    key={req.id}
                    className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-slate-200">
                          <img
                            src={req.avatar}
                            alt="Avatar"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="text-[17px] font-extrabold text-slate-900 leading-tight mb-1">
                            {req.title}
                          </h3>
                          <p className="text-sm text-slate-500 font-medium tracking-tight">
                            Client: {req.client}
                          </p>
                        </div>
                      </div>
                      <span className="text-blue-600 text-[17px] font-extrabold mt-0.5">
                        {req.price}
                      </span>
                    </div>
                    <p className="text-[15px] font-medium text-slate-600 leading-snug mb-5">
                      {req.description}
                    </p>

                    {/* Action Buttons based on status AND Role */}
                    {req.status === "Pending" && req.role === "seller" && (
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleAccept(req.id)}
                          disabled={loadingId === req.id}
                          className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-colors shadow-sm active:scale-[0.98] disabled:opacity-75"
                        >
                          {loadingId === req.id ? (
                            <svg
                              className="animate-spin h-4 w-4 text-white"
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
                            <CheckIcon />
                          )}
                          {loadingId === req.id ? "Accepting..." : "Accept"}
                        </button>
                        <button
                          onClick={() => handleDecline(req.id)}
                          className="flex-1 flex items-center justify-center py-3 bg-red-50 hover:bg-red-100 text-red-600 font-bold rounded-2xl transition-colors active:scale-[0.98]"
                        >
                          <XIcon /> Decline
                        </button>
                      </div>
                    )}

                    {req.status === "Pending" && req.role === "buyer" && (
                      <div className="flex gap-3">
                        <div className="flex-1 flex items-center justify-center py-3 bg-amber-50 text-amber-600 font-bold rounded-2xl border border-amber-200/50">
                          Awaiting Response
                        </div>
                        <button
                          onClick={() => handleCancel(req.id)}
                          className="flex-1 flex items-center justify-center py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-2xl transition-colors active:scale-[0.98]"
                        >
                          <XIcon /> Cancel Request
                        </button>
                      </div>
                    )}

                    {req.status === "Accepted" && (
                      <div className="flex gap-3">
                        <Link
                          to="/student-job-description"
                          state={{ request: req, isPaid: req.paid }}
                          className={`w-full flex items-center justify-center gap-2 py-3 font-bold rounded-2xl transition-colors shadow-sm active:scale-[0.98] ${
                            req.role === "buyer" && !req.paid
                              ? "bg-amber-500 hover:bg-amber-600 text-white"
                              : "bg-blue-600 hover:bg-blue-700 text-white"
                          }`}
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                          {req.role === "buyer" && !req.paid
                            ? "Fund Escrow to Start"
                            : "View Workspace"}
                        </Link>
                      </div>
                    )}

                    {req.status === "Delivered" && (
                      <div className="flex gap-3">
                        <Link
                          to="/student-job-description"
                          state={{ request: req }}
                          className={`w-full flex items-center justify-center gap-2 py-3 font-bold rounded-2xl transition-colors shadow-sm active:scale-[0.98] ${
                            req.role === "buyer"
                              ? "bg-green-600 hover:bg-green-700 text-white"
                              : "bg-blue-50 text-blue-700 border border-blue-200"
                          }`}
                        >
                          {req.role === "buyer" ? (
                            <>
                              <CheckIcon /> Review & Approve Work
                            </>
                          ) : (
                            "Waiting for Approval"
                          )}
                        </Link>
                      </div>
                    )}

                    {req.status === "Completed" && (
                      <div className="flex gap-3">
                        <Link
                          to="/student-job-description"
                          state={{ request: req }}
                          className="w-full flex items-center justify-center py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-2xl transition-colors active:scale-[0.98]"
                        >
                          <CheckIcon /> View Completed Job
                        </Link>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Floating Action Button - Post a Job */}
            <div className="fixed bottom-24 right-5 z-20">
              <Link
                to="/student-post-job-request"
                className="w-14 h-14 bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-700 transition-transform active:scale-90 relative"
                title="Post a Job"
              >
                <PlusIcon />
              </Link>
            </div>
          </div>
        )}

        {/* ── EXPLORE TAB: Student Skills Marketplace ── */}
        {!selectedJob && activeTab === "Explore" && exploreView === "list" && (
          <div className="pt-4 pb-28 space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </span>
              <input
                type="text"
                placeholder="Search skills, e.g. 'Python Tutoring'"
                value={exploreSearch}
                onChange={(e) => setExploreSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-100 shadow-sm rounded-2xl text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all text-slate-600 placeholder:text-slate-400 font-medium"
              />
            </div>

            {/* Category Chips */}
            <div className="flex overflow-x-auto gap-2.5 pb-2 -mx-4 px-4 scrollbar-hide">
              {exploreCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setExploreCategory(cat)}
                  className={`whitespace-nowrap px-4 py-2.5 rounded-full text-sm font-bold flex-shrink-0 transition-transform active:scale-95 ${
                    exploreCategory === cat
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Header */}
            <div className="flex items-baseline justify-between mt-2">
              <h2 className="text-[18px] font-extrabold text-slate-900">
                Featured Skills
              </h2>
              <span className="text-[13px] font-bold text-slate-500">
                {filteredSkills.length} available
              </span>
            </div>

            {/* Cards */}
            {filteredSkills.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-slate-400 font-semibold text-[15px]">
                  No skills found
                </p>
                <p className="text-slate-300 text-[13px] mt-1 font-medium">
                  Try a different search or category
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {filteredSkills.map((s) => (
                  <div
                    key={s.id}
                    className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100"
                  >
                    <div className="relative h-44">
                      <img
                        src={s.cover}
                        alt={s.skill}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-3 right-3 bg-white text-blue-600 text-[11px] font-black px-3 py-1 rounded-full shadow-lg border border-blue-100">
                        {s.price}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <img
                          src={s.avatar}
                          alt={s.name}
                          className="w-7 h-7 rounded-full object-cover border border-slate-100"
                        />
                        <p className="text-[13px] font-bold text-slate-600">
                          {s.name}{" "}
                          <span className="mx-1 text-slate-300">•</span>{" "}
                          {s.department}
                        </p>
                      </div>
                      <h3 className="text-[17px] font-extrabold text-slate-900 mb-2 tracking-tight">
                        {s.skill}
                      </h3>
                      <div className="flex items-center gap-1.5 mb-4">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className={`w-4 h-4 ${i < Math.floor(s.rating) ? "text-yellow-400" : "text-slate-200"}`}
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-[12px] font-bold text-slate-500">
                          {s.rating} ({s.reviews} reviews)
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          setLoadingProfileId(s.id);
                          setTimeout(() => {
                            setLoadingProfileId(null);
                            setSelectedStudent(s);
                            setExploreView("profile");
                          }, 600);
                        }}
                        disabled={loadingProfileId === s.id}
                        className="w-full py-3.5 bg-[#1C4ED8] hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-sm active:scale-[0.98] text-[14px] flex items-center justify-center gap-2 disabled:opacity-80"
                      >
                        {loadingProfileId === s.id ? (
                          <>
                            <svg
                              className="animate-spin h-4 w-4 text-white"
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
                            <span>Loading...</span>
                          </>
                        ) : (
                          "View Profile"
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── EXPLORE: Student Profile View ── */}
        {!selectedJob &&
          activeTab === "Explore" &&
          exploreView === "profile" &&
          selectedStudent && (
            <div className="pb-32">
              {/* Profile Header */}
              <div className="flex flex-col items-center text-center pt-6 pb-5 px-4">
                <img
                  src={selectedStudent.avatar}
                  alt={selectedStudent.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md ring-2 ring-blue-50 mb-3"
                />
                <h2 className="text-[22px] font-extrabold text-slate-900 tracking-tight">
                  {selectedStudent.name}
                </h2>
                <p className="text-[14px] text-blue-600 font-bold mb-1">
                  {selectedStudent.skill} · {selectedStudent.department}
                </p>
                <div className="flex items-center gap-1">
                  <svg
                    className="w-4 h-4 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-[14px] font-bold text-slate-700">
                    {selectedStudent.rating}
                  </span>
                  <span className="text-[13px] text-slate-400 font-medium">
                    ({selectedStudent.reviews} reviews)
                  </span>
                </div>
              </div>

              <div className="px-4 space-y-7">
                {/* Bio */}
                <div>
                  <h3 className="text-[16px] font-extrabold text-slate-900 mb-2">
                    Bio
                  </h3>
                  <p className="text-[14px] font-medium text-slate-600 leading-relaxed">
                    {selectedStudent.bio}
                  </p>
                </div>

                {/* Skills */}
                <div>
                  <h3 className="text-[16px] font-extrabold text-slate-900 mb-3">
                    Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedStudent.skills.map((sk) => (
                      <span
                        key={sk}
                        className="bg-slate-100 text-slate-700 text-[13px] font-bold px-4 py-1.5 rounded-full border border-slate-200"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Portfolio */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-[16px] font-extrabold text-slate-900">
                      Portfolio
                    </h3>
                    <span className="text-[12px] font-bold text-blue-600">
                      View All
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedStudent.portfolio.map((p, i) => (
                      <div
                        key={i}
                        className="aspect-[4/3] bg-gradient-to-br from-slate-100 to-blue-50 rounded-2xl border border-slate-200 flex items-center justify-center p-3"
                      >
                        <p className="text-[12px] font-bold text-slate-600 text-center">
                          {p.title}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reviews */}
                <div>
                  <h3 className="text-[16px] font-extrabold text-slate-900 mb-4">
                    Client Reviews
                  </h3>
                  <div className="space-y-4">
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center text-[11px] font-bold text-blue-700">
                          JS
                        </div>
                        <div>
                          <p className="text-[13px] font-bold text-slate-900">
                            Jordan Smith
                          </p>
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className="w-3 h-3 text-yellow-400"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-[13px] text-slate-600 font-medium leading-relaxed">
                        "Amazing to work with! Delivered ahead of schedule and
                        took my feedback perfectly."
                      </p>
                    </div>
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 bg-purple-200 rounded-full flex items-center justify-center text-[11px] font-bold text-purple-700">
                          MG
                        </div>
                        <div>
                          <p className="text-[13px] font-bold text-slate-900">
                            Maria Garcia
                          </p>
                          <div className="flex gap-0.5">
                            {[...Array(4)].map((_, i) => (
                              <svg
                                key={i}
                                className="w-3 h-3 text-yellow-400"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-[13px] text-slate-600 font-medium leading-relaxed">
                        "Great attention to detail. High-quality work that
                        helped us secure the project."
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/student-review"
                    className="block w-full text-center text-[13px] font-bold text-blue-600 mt-4 hover:underline"
                  >
                    Read All {selectedStudent.reviews} Reviews
                  </Link>
                </div>
              </div>

              {/* Sticky CTA */}
              <div className="fixed bottom-[72px] left-0 right-0 bg-white border-t border-slate-100 p-4 flex items-center gap-3 z-30">
                <Link
                  to="/student-messages"
                  className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0 hover:bg-slate-200 transition-colors"
                >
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
                      d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </Link>
                <button
                  onClick={() => setExploreView("sendRequest")}
                  className="flex-1 py-3.5 bg-[#1C4ED8] hover:bg-blue-700 text-white font-bold rounded-2xl transition-colors shadow-md shadow-blue-200 active:scale-[0.98] text-[15px]"
                >
                  Send Job Request
                </button>
              </div>
            </div>
          )}

        {/* ── EXPLORE: Send Job Request Form ── */}
        {!selectedJob &&
          activeTab === "Explore" &&
          exploreView === "sendRequest" &&
          selectedStudent && (
            <div className="pb-40 pt-4 px-0 space-y-6">
              {/* Student Info Card */}
              <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-center gap-4">
                <img
                  src={selectedStudent.avatar}
                  alt={selectedStudent.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-slate-100 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-[17px] font-extrabold text-slate-900">
                    {selectedStudent.name}
                  </h3>
                  <p className="text-[13px] font-bold text-blue-600">
                    {selectedStudent.skill}
                  </p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <svg
                      className="w-3.5 h-3.5 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-[12px] font-bold text-slate-700">
                      {selectedStudent.rating}
                    </span>
                    <span className="text-[12px] text-slate-400 font-medium">
                      ({selectedStudent.reviews} reviews)
                    </span>
                  </div>
                </div>
                <span className="text-[15px] font-extrabold text-blue-600 flex-shrink-0">
                  {selectedStudent.price}
                </span>
              </div>

              {/* Request Details */}
              <div>
                <h3 className="text-[15px] font-extrabold text-slate-900 mb-2.5 px-1">
                  Request Details
                </h3>
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 focus-within:border-blue-300 transition-colors">
                  <textarea
                    rows={5}
                    value={jobRequestNote}
                    onChange={(e) => setJobRequestNote(e.target.value)}
                    placeholder={`Explain the project scope, specific deliverables, and any relevant details for ${selectedStudent.name}...`}
                    className="w-full bg-transparent p-4 text-[14px] font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none resize-none leading-relaxed"
                  />
                </div>
              </div>

              {/* Budget Range */}
              <div>
                <h3 className="text-[15px] font-extrabold text-slate-900 mb-2.5 px-1">
                  Budget Range
                </h3>
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 px-4 py-3.5 flex items-center gap-2 focus-within:border-blue-300 transition-colors">
                  <span className="text-slate-400 font-bold">$</span>
                  <input
                    type="number"
                    placeholder="e.g. 50"
                    min="0"
                    value={jobRequestBudget}
                    onChange={(e) => setJobRequestBudget(e.target.value)}
                    className="w-full bg-transparent text-[15px] font-bold text-slate-700 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Deadline */}
              <div>
                <h3 className="text-[15px] font-extrabold text-slate-900 mb-2.5 px-1">
                  Deadline
                </h3>
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 px-4 py-3.5 flex items-center gap-3 focus-within:border-blue-300 transition-colors">
                  <svg
                    className="w-5 h-5 text-slate-400 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <input
                    type="date"
                    value={jobRequestDeadline}
                    onChange={(e) => setJobRequestDeadline(e.target.value)}
                    className="w-full bg-transparent text-[15px] font-bold text-slate-700 focus:outline-none"
                  />
                </div>
              </div>

              {/* Attachments */}
              <div>
                <h3 className="text-[15px] font-extrabold text-slate-900 mb-2.5 px-1">
                  Attachments (Optional)
                </h3>
                <button
                  onClick={() => alert("File upload coming soon!")}
                  className="w-full bg-white rounded-3xl border-2 border-dashed border-slate-200 p-8 flex flex-col items-center justify-center hover:border-blue-300 hover:bg-blue-50 transition-colors group"
                >
                  <svg
                    className="w-8 h-8 text-slate-300 mb-2 group-hover:text-blue-400 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z"
                    />
                  </svg>
                  <p className="text-[13px] font-medium text-slate-500 group-hover:text-slate-700 transition-colors">
                    Upload project brief or assets (max 25MB)
                  </p>
                </button>
              </div>

              {/* Sticky Submit */}
              <div className="fixed bottom-[72px] left-0 right-0 bg-white border-t border-slate-100 p-4 z-30">
                <div className="max-w-2xl mx-auto">
                  <button
                    onClick={() => {
                      setIsSendingRequest(true);
                      setTimeout(() => {
                        setIsSendingRequest(false);
                        setRequestSent(true);
                        setTimeout(() => {
                          setRequestSent(false);
                          setExploreView("list");
                          setSelectedStudent(null);
                          setJobRequestNote("");
                          setJobRequestBudget("");
                          setJobRequestDeadline("");
                        }, 2000);
                      }, 1500);
                    }}
                    disabled={isSendingRequest || requestSent}
                    className={`w-full py-4 font-bold text-[15px] rounded-2xl transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${requestSent ? "bg-green-600 text-white shadow-green-200 shadow-md" : "bg-[#1C4ED8] hover:bg-blue-700 text-white shadow-md shadow-blue-200 disabled:opacity-75"}`}
                  >
                    {isSendingRequest && (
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
                    {requestSent ? (
                      "✓ Request Sent!"
                    ) : isSendingRequest ? (
                      "Sending..."
                    ) : (
                      <>
                        <span>Send Request</span>
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.5}
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                          />
                        </svg>
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-center text-slate-400 font-medium mt-2 leading-relaxed">
                    By sending this request, you agree to the Campus Marketplace{" "}
                    <span className="text-blue-500 font-bold">
                      Terms of Service
                    </span>
                    . The provider will be notified immediately.
                  </p>
                </div>
              </div>
            </div>
          )}
      </div>

      {/* Mobile Bottom Navigation Menu */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 flex justify-around items-center px-2 py-3 pb-safe z-20">
        <Link
          to="/student-dashboard"
          className="flex flex-col items-center p-1 group"
        >
          <HomeOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Home
          </span>
        </Link>
        <Link to="/student-jobs" className="flex flex-col items-center p-1">
          <BriefcaseSolid />
          <span className="text-[10px] font-bold text-blue-600">Jobs</span>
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
        <Link
          to="/student-profile"
          className="flex flex-col items-center p-1 group"
        >
          <UserOutline />
          <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600">
            Profile
          </span>
        </Link>
      </div>

      {/* Mobile Sidebar Drawer */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm transition-opacity"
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
                <button
                  onClick={() => {
                    setActiveTab("Jobs");
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center px-4 py-3 font-bold rounded-xl transition text-left ${activeTab === "Jobs" ? "bg-blue-50 text-blue-600" : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"}`}
                >
                  Jobs
                </button>
                <button
                  onClick={() => {
                    setActiveTab("Explore");
                    setExploreView("list");
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center px-4 py-3 font-bold rounded-xl transition text-left ${activeTab === "Explore" ? "bg-blue-50 text-blue-600" : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"}`}
                >
                  Explore Students
                </button>
                <button
                  onClick={() => {
                    setActiveTab("Requests");
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center px-4 py-3 font-bold rounded-xl transition text-left ${activeTab === "Requests" ? "bg-blue-50 text-blue-600" : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"}`}
                >
                  My Requests
                </button>
                <Link
                  to="/student-skills"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-4 py-3 text-slate-600 font-medium rounded-xl hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  My Skills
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

export default StudentJobs;
