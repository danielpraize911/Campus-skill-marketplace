import { Link } from "react-router-dom";
import heroImage from "../assets/images/hero-students.jpg";

/* ─────────────── SVG Icons ─────────────── */
const ShieldIcon = () => (
  <svg
    className="w-7 h-7"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    />
  </svg>
);

const BadgeCheckIcon = () => (
  <svg
    className="w-7 h-7"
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

const AcademicCapIcon = () => (
  <svg
    className="w-7 h-7"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 14l9-5-9-5-9 5 9 5zm0 0v6m0-6l-3.5 2m3.5-2l3.5 2M3 7l9 5"
    />
  </svg>
);

const SearchIcon = () => (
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
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

const ChatIcon = () => (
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
      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
    />
  </svg>
);

const CheckCircleIcon = () => (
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
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

/* ─────────────── Avatar placeholder ─────────────── */
const Avatar = ({ initials, color }) => (
  <div
    className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white shadow-sm flex-shrink-0 ${color}`}
  >
    {initials}
  </div>
);

/* ─────────────── Feature Card ─────────────── */
const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 flex flex-col gap-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
      {icon}
    </div>
    <h3 className="text-lg font-bold text-gray-900">{title}</h3>
    <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
  </div>
);

/* ─────────────── Step Card ─────────────── */
const StepCard = ({ number, icon, title, description }) => (
  <div className="flex flex-col items-center text-center gap-4 px-4">
    <div className="relative">
      <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
        {icon}
      </div>
      <span className="absolute -top-2 -right-2 w-6 h-6 bg-white border-2 border-blue-600 text-blue-600 rounded-full text-xs font-bold flex items-center justify-center">
        {number}
      </span>
    </div>
    <div>
      <h3 className="text-base font-bold text-gray-900 mb-1">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

/* ─────────────── Main Home Component ─────────────── */
function Home() {
  return (
    <div className="bg-white text-gray-900">
      {/* ══════════════════ HERO SECTION ══════════════════ */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-16 pb-24 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          {/* Left: Text Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* CSM Logo */}
            <div className="mb-8 flex justify-center lg:justify-start">
              <img
                src="/csm-logo.svg"
                alt="CSM Logo"
                className="h-24 w-24 drop-shadow-lg"
              />
            </div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
              500+ Students Already Joined
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight mb-6">
              Unlock <span className="text-blue-600">Campus</span>
              <br />
              Talent
            </h1>

            {/* Subtext */}
            <p className="text-lg text-gray-500 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              Find trusted student experts for design, coding, tutoring, and
              more. A marketplace built by students, for the campus community.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <Link
                to="/register"
                className="bg-blue-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200 shadow-lg shadow-blue-200 hover:shadow-blue-300 hover:-translate-y-0.5 text-center"
              >
                Get Started
              </Link>
              <Link
                to="/dashboard"
                className="bg-white text-blue-600 border-2 border-blue-200 px-8 py-3.5 rounded-xl font-semibold hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 text-center"
              >
                View Marketplace
              </Link>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-4 justify-center lg:justify-start">
              <div className="flex -space-x-2">
                <Avatar initials="AK" color="bg-blue-500" />
                <Avatar initials="MJ" color="bg-indigo-500" />
                <Avatar initials="SK" color="bg-violet-500" />
                <Avatar initials="TN" color="bg-blue-400" />
                <div className="w-9 h-9 rounded-full bg-gray-100 border-2 border-white shadow-sm flex items-center justify-center text-[10px] font-bold text-gray-500 flex-shrink-0">
                  +1k
                </div>
              </div>
              <p className="text-sm text-gray-500 font-medium">
                Join <span className="text-gray-900 font-semibold">1,000+</span>{" "}
                students already collaborating
              </p>
            </div>
          </div>

          {/* Right: Hero Image */}
          <div className="flex-1 flex justify-center lg:justify-end w-full">
            <div className="relative w-full max-w-md lg:max-w-lg">
              {/* Decorative blobs */}
              <div className="absolute -top-6 -left-6 w-40 h-40 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-pulse"></div>
              <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-pulse"></div>

              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                <img
                  src={heroImage}
                  alt="Students collaborating on campus"
                  className="w-full h-auto object-cover"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />
                {/* Fallback illustration */}
                <div
                  className="hidden w-full aspect-[4/3] bg-gradient-to-br from-blue-100 to-indigo-200 items-center justify-center flex-col gap-3 p-8"
                  style={{ display: "none" }}
                >
                  <div className="flex gap-4">
                    <div className="w-16 h-16 bg-blue-400 rounded-2xl opacity-60"></div>
                    <div className="w-16 h-16 bg-indigo-400 rounded-2xl opacity-60"></div>
                  </div>
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 bg-blue-300 rounded-full"></div>
                    <div className="space-y-2">
                      <div className="w-24 h-2 bg-blue-300 rounded-full"></div>
                      <div className="w-16 h-2 bg-blue-200 rounded-full"></div>
                    </div>
                  </div>
                  <div className="w-32 h-8 bg-blue-500 rounded-lg opacity-70"></div>
                </div>

                {/* Stat chip overlays */}
                <div className="absolute top-4 left-4 bg-white shadow-lg rounded-xl px-3 py-2 flex items-center gap-2">
                  <span className="text-green-500 text-lg font-bold">✓</span>
                  <div>
                    <p className="text-xs text-gray-400">Verified Students</p>
                    <p className="text-sm font-bold text-gray-800">500+</p>
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 bg-white shadow-lg rounded-xl px-3 py-2 flex items-center gap-2">
                  <span className="text-blue-500 text-lg">⭐</span>
                  <div>
                    <p className="text-xs text-gray-400">Avg Rating</p>
                    <p className="text-sm font-bold text-gray-800">4.9 / 5.0</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ FEATURES SECTION ══════════════════ */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">
              Why CSM
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-4">
              Built for Campus Life
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
              Everything you need to connect, collaborate, and get things done —
              all within your university ecosystem.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={<ShieldIcon />}
              title="Secure Payments"
              description="Funds are held securely in escrow until work is completed and approved. Your money is always protected."
            />
            <FeatureCard
              icon={<BadgeCheckIcon />}
              title="Verified Students"
              description="Every student on the platform is verified with valid university credentials, ensuring trust and authenticity."
            />
            <FeatureCard
              icon={<AcademicCapIcon />}
              title="Campus Focused"
              description="Service categories tailored specifically for university needs — from assignments to event planning."
            />
          </div>
        </div>
      </section>

      {/* ══════════════════ HOW IT WORKS SECTION ══════════════════ */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">
              Simple Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-4">
              How It Works
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
              From finding a skill to getting your project done — in three easy
              steps.
            </p>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connector line (desktop) */}
            <div
              className="hidden md:block absolute top-8 left-1/6 right-1/6 h-0.5 bg-blue-100 z-0"
              style={{
                left: "calc(16.67% + 2rem)",
                right: "calc(16.67% + 2rem)",
              }}
            ></div>

            <StepCard
              number="1"
              icon={<SearchIcon />}
              title="Search"
              description="Find the exact skill you need from our curated campus marketplace."
            />
            <StepCard
              number="2"
              icon={<ChatIcon />}
              title="Connect"
              description="Message student experts directly, discuss your project needs and timeline."
            />
            <StepCard
              number="3"
              icon={<CheckCircleIcon />}
              title="Get It Done"
              description="Work gets completed confidently with secure payments and reviews."
            />
          </div>
        </div>
      </section>

      {/* ══════════════════ CTA SECTION ══════════════════ */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl px-8 py-16 sm:px-16 text-center shadow-xl shadow-blue-100">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">
              Ready to hire your first
              <br className="hidden sm:block" /> student expert?
            </h2>
            <p className="text-blue-100 text-base sm:text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Join thousands of students getting work done faster, smarter, and
              more affordably.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="bg-white text-blue-600 font-bold px-8 py-3.5 rounded-xl hover:bg-blue-50 transition-all duration-200 shadow-lg text-center"
              >
                Join as a Client
              </Link>
              <Link
                to="/register"
                className="bg-transparent text-white font-bold px-8 py-3.5 rounded-xl border-2 border-white hover:bg-white/10 transition-all duration-200 text-center"
              >
                Become a Seller
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ FOOTER ══════════════════ */}
      <footer className="bg-gray-900 text-gray-400 pt-16 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Top Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-800">
            {/* Brand Column */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-1">
              <Link
                to="/"
                className="text-white text-2xl font-extrabold tracking-tight"
              >
                CSM
              </Link>
              <p className="mt-3 text-sm leading-relaxed max-w-xs">
                A campus skill marketplace connecting students with trusted
                peers for every kind of project.
              </p>
              {/* Social Icons */}
              <div className="flex gap-4 mt-6">
                <a
                  href="#"
                  aria-label="Twitter"
                  className="text-gray-500 hover:text-white transition-colors duration-200"
                >
                  <TwitterIcon />
                </a>
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="text-gray-500 hover:text-white transition-colors duration-200"
                >
                  <LinkedInIcon />
                </a>
                <a
                  href="#"
                  aria-label="Instagram"
                  className="text-gray-500 hover:text-white transition-colors duration-200"
                >
                  <InstagramIcon />
                </a>
              </div>
            </div>

            {/* Platform Links */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
                Platform
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Browse Services
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Become a Seller
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Pricing
                  </a>
                </li>
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
                Company
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
                Legal
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Cookie Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Refund Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="flex flex-col sm:flex-row justify-between items-center pt-8 gap-4 text-xs text-gray-600">
            <p>
              © {new Date().getFullYear()} Campus Skill Marketplace. All rights
              reserved.
            </p>
            <p>Made with ❤️ for students, by students.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
