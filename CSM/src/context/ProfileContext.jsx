import { createContext, useContext, useState } from "react";

const DEFAULT_PROFILE = {
  fullName: "Alex Thompson",
  university: "Federal University Of Kashere",
  department: "Design & Media",
  level: "400 Level",
  bio: "Senior UX Design student at State University. Passionate about creating accessible digital experiences and interactive prototyping. Looking for Summer 2024 internships.",
  portfolioLink: "https://behance.net/alexthompson",
  linkedinProfile: "https://linkedin.com/in/alex-t",
  avatar: "https://i.pravatar.cc/150?img=7",
  // Skills (tags)
  skills: ["UI Design", "Python", "Logo Design", "Mobile Dev"],
  // Experience checklist
  experiences: [
    { id: 1, title: "UX Design Intern – TechNova Ltd", period: "Jun 2023 – Aug 2023", checked: true },
    { id: 2, title: "Freelance Logo Designer", period: "2022 – Present", checked: true },
  ],
  // Portfolio items (title + url)
  portfolioItems: [
    { id: 1, title: "E-Commerce App UI", url: "https://behance.net/alexthompson/ecommerce" },
    { id: 2, title: "Brand Identity – GreenLeaf", url: "https://behance.net/alexthompson/greenleaf" },
  ],
  // Linked Bank Accounts
  banks: [
    { id: 1, name: "Chase Bank", ending: "4532" },
    { id: 2, name: "Wells Fargo", ending: "8910" },
  ],
  // Persistent P2P Info
  p2pInfo: {
    name: "",
    bank: "",
    account: "",
  },
};

function loadProfile() {
  try {
    const saved = localStorage.getItem("csm_student_profile");
    if (saved) return { ...DEFAULT_PROFILE, ...JSON.parse(saved) };
  } catch (_) {}
  return DEFAULT_PROFILE;
}

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(loadProfile);

  const updateProfile = (updates) => {
    const next = { ...profile, ...updates };
    setProfile(next);
    try { localStorage.setItem("csm_student_profile", JSON.stringify(next)); } catch (_) {}
  };

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  return useContext(ProfileContext);
}
