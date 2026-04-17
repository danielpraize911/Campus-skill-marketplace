import { useState, useEffect } from "react";

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Auto-advance slides every 3 seconds
    const timer = setTimeout(() => {
      if (step < 3) {
        setStep(step + 1);
      }
    }, 3500);
    return () => clearTimeout(timer);
  }, [step]);

  const handleSkip = () => {
    setFadeOut(true);
    setTimeout(() => onComplete(), 500);
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      setFadeOut(true);
      setTimeout(() => onComplete(), 500);
    }
  };

  const slides = [
    {
      title: "Welcome to CSM",
      subtitle: "Campus Skill Marketplace",
      description:
        "Connect with talented students and find the skills you need",
      icon: "🎓",
    },
    {
      title: "Find Expert Help",
      subtitle: "Browse Top Talents",
      description:
        "Discover skilled students offering services in coding, design, tutoring, and more",
      icon: "🔍",
    },
    {
      title: "Secure Payments",
      subtitle: "Peace of Mind",
      description:
        "All transactions are protected with escrow. Pay only when work is complete",
      icon: "🔒",
    },
    {
      title: "Get Started",
      subtitle: "Join the Community",
      description:
        "Create your account and start collaborating with campus experts today",
      icon: "🚀",
    },
  ];

  const currentSlide = slides[step];

  return (
    <div
      className={`fixed inset-0 bg-white flex flex-col items-center justify-center z-50 transition-opacity duration-500 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Skip Button */}
      <button
        onClick={handleSkip}
        className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 font-medium text-sm transition-colors"
      >
        Skip
      </button>

      {/* Main Content */}
      <div className="w-full h-full flex flex-col items-center justify-center px-6 space-y-8">
        {/* Logo with animation */}
        <div
          className={`transition-all duration-700 ${step === 0 ? "scale-100 opacity-100" : "scale-75 opacity-50"}`}
        >
          <img
            src="/csm-logo.svg"
            alt="CSM"
            className="h-48 w-48 drop-shadow-lg"
          />
        </div>

        {/* Slide Content */}
        <div className="text-center space-y-4 max-w-md animate-fadeIn">
          <div className="text-6xl">{currentSlide.icon}</div>
          <h1 className="text-4xl font-bold text-gray-900">
            {currentSlide.title}
          </h1>
          <p className="text-lg text-blue-600 font-semibold">
            {currentSlide.subtitle}
          </p>
          <p className="text-gray-600 text-base leading-relaxed">
            {currentSlide.description}
          </p>
        </div>

        {/* Progress Dots */}
        <div className="flex gap-2 justify-center pt-8">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setStep(index)}
              className={`h-3 rounded-full transition-all duration-300 ${
                index === step ? "bg-blue-600 w-8" : "bg-gray-300 w-3"
              }`}
            />
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-4 justify-center pt-4">
          <button
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
            className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Back
          </button>
          <button
            onClick={handleNext}
            className="px-8 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
          >
            {step === 3 ? "Get Started" : "Next"}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
