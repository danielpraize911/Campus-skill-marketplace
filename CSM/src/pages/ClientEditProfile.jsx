import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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

function ClientEditProfile() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const fileInputRef = useRef(null);

  // Initialize profile state FIRST
  const [profile, setProfile] = useState({
    fullName: "",
    company: "",
    position: "", // Position/Job title (not the user role)
    bio: "",
    phone: "",
    avatar: "",
    linkedIn: "",
  });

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
        setProfile({
          fullName: (data.firstName || "") + " " + (data.lastName || ""),
          company: data.company || "",
          position: data.position || "", // Position/Job title
          bio: data.bio || "",
          phone: data.phone || "+234 812 345 6789",
          avatar: data.avatar || "https://i.pravatar.cc/150?img=8",
          linkedIn: data.linkedinProfile || "",
        });
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching profile:", error);
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, [user?.id, navigate]);

  const handleSave = async (e) => {
    e.preventDefault();

    // Validate full name
    if (!profile.fullName.trim()) {
      alert("Full name is required");
      return;
    }

    setIsSaving(true);
    try {
      // Parse full name into first and last name
      const nameParts = profile.fullName.trim().split(" ").filter(Boolean);
      const firstName = nameParts[0] || "";
      const lastName = nameParts.slice(1).join(" ").trim() || "";

      if (!firstName) {
        alert("First name is required");
        setIsSaving(false);
        return;
      }

      const updateData = {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        company: profile.company.trim(),
        position: profile.position.trim(), // Position/Job title (not role)
        bio: profile.bio.trim(),
        phone: profile.phone.trim(),
        linkedinProfile: profile.linkedIn.trim(),
      };

      console.log("Sending update data:", updateData);
      console.log("User ID:", user.id);

      // Send to API
      const response = await userAPI.update(user.id, updateData);
      console.log("Update response:", response);

      setIsSaving(false);
      // Navigate with state to trigger refetch
      navigate("/client-profile", { state: { refreshTime: Date.now() } });
    } catch (error) {
      console.error("Full error object:", error);
      console.error("Error message:", error?.message);
      console.error("Error data:", error?.data);
      const errorMessage =
        error?.message || "Failed to save profile. Please try again.";
      alert(errorMessage);
      setIsSaving(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((p) => ({ ...p, [name]: value }));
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
          Edit Profile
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
          />
          <div className="relative mb-3">
            <div className="w-28 h-28 rounded-full overflow-hidden ring-4 ring-white shadow-lg">
              <img
                src={profile.avatar}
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

        <div className="flex gap-4">
          {/* Full Name */}
          <div className="flex-1">
            <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              value={profile.fullName}
              onChange={handleChange}
              placeholder="Your full name"
              className="w-full bg-white border border-slate-200 px-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
            />
          </div>

          {/* Role/Position */}
          <div className="flex-[2]">
            <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
              Role / Position
            </label>
            <input
              type="text"
              name="position"
              value={profile.position}
              onChange={handleChange}
              placeholder="e.g. Entrepreneurship Club President"
              className="w-full bg-white border border-slate-200 px-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
            />
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          {/* Company Name */}
          <div>
            <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
              Company / Organization
            </label>
            <input
              type="text"
              name="company"
              value={profile.company}
              onChange={handleChange}
              placeholder="e.g. TechCorp Solutions"
              className="w-full bg-white border border-slate-200 px-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              placeholder="+234 XXX XXX XXXX"
              className="w-full bg-white border border-slate-200 px-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
            />
            <p className="text-[12px] text-slate-500 mt-1.5">
              Nigerian phone number format: +234 XXX XXX XXXX
            </p>
          </div>

          {/* Bio */}
          <div>
            <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
              Bio
            </label>
            <textarea
              rows={4}
              name="bio"
              value={profile.bio}
              onChange={handleChange}
              placeholder="Tell people about yourself or your organization..."
              className="w-full bg-white border border-slate-200 px-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all resize-none leading-relaxed shadow-sm"
            />
          </div>

          {/* LinkedIn Profile */}
          <div>
            <label className="block text-[13px] font-bold text-slate-700 mb-1.5">
              LinkedIn Profile (Optional)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2">
                <LinkedInIcon />
              </span>
              <input
                type="url"
                name="linkedIn"
                value={profile.linkedIn}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/yourname"
                className="w-full bg-white border border-slate-200 pl-11 pr-4 py-3.5 rounded-2xl text-[15px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Action Buttons */}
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
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="block w-full bg-slate-200 text-slate-600 font-bold text-[16px] py-4 rounded-[20px] hover:bg-slate-300 active:scale-[0.98] text-center"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ClientEditProfile;
