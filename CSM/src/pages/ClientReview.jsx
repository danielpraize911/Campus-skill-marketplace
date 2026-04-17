import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ArrowLeftIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);

const StarIcon = ({ filled, onClick, size = "w-8 h-8" }) => (
  <button onClick={onClick} className="focus:outline-none transition-transform active:scale-90">
    <svg className={`${size} ${filled ? "text-yellow-400" : "text-slate-200"}`} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  </button>
);

function ClientReview() {
  const navigate = useNavigate();
  const location = useLocation();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Check if payment was confirmed
  const { job, paymentConfirmed } = location.state || {};
  
  // If no payment confirmation, redirect back
  if (!paymentConfirmed && !job?.paymentStatus) {
    // In production, you might want to show a message instead
    console.warn("Payment not confirmed yet");
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) return;
    
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Save review to localStorage
    const reviewData = {
      jobId: job?.id || "demo",
      rating,
      review,
      reviewer: "Client",
      date: new Date().toISOString(),
    };
    
    const existingReviews = JSON.parse(localStorage.getItem("csm_reviews") || "[]");
    existingReviews.push(reviewData);
    localStorage.setItem("csm_reviews", JSON.stringify(existingReviews));
    
    setIsSubmitting(false);
    navigate("/client-orders");
  };

  const ratingLabels = ["", "Poor", "Fair", "Good", "Very Good", "Excellent"];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <div className="bg-white px-5 py-4 flex items-center gap-4 border-b border-slate-100 sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 rounded-full hover:bg-slate-50 transition text-slate-700"
        >
          <ArrowLeftIcon />
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="text-[17px] font-black text-slate-900 truncate">
            Leave a Review
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 max-w-2xl mx-auto w-full px-4 py-6">
        {/* Worker Info */}
        <div className="bg-white rounded-3xl border border-slate-100 p-5 mb-6 text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
            AR
          </div>
          <h2 className="text-xl font-black text-slate-900">Alex Rivers</h2>
          <p className="text-slate-500 text-sm">UI/UX Design for Student App</p>
        </div>

        {/* Rating Section */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6 mb-6">
          <h3 className="text-lg font-extrabold text-slate-900 text-center mb-2">
            How was your experience?
          </h3>
          <p className="text-slate-500 text-center text-sm mb-6">
            Rate your experience working with this student
          </p>

          {/* Star Rating */}
          <div className="flex justify-center gap-2 mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <StarIcon
                key={star}
                filled={star <= (hoverRating || rating)}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
              />
            ))}
          </div>

          {/* Rating Label */}
          <p className="text-center font-bold text-blue-600 min-h-[24px]">
            {hoverRating ? ratingLabels[hoverRating] : rating ? ratingLabels[rating] : ""}
          </p>
        </div>

        {/* Review Text */}
        <div className="bg-white rounded-3xl border border-slate-100 p-5 mb-6">
          <h3 className="text-lg font-extrabold text-slate-900 mb-3">
            Share your experience
          </h3>
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="What went well? What could be improved? Your feedback helps other clients make better decisions."
            className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-700"
          />
          <p className="text-xs text-slate-400 mt-2 text-right">
            {review.length}/500 characters
          </p>
        </div>

        {/* Quick Tags */}
        <div className="bg-white rounded-3xl border border-slate-100 p-5 mb-6">
          <h3 className="text-lg font-extrabold text-slate-900 mb-3">
            What stood out?
          </h3>
          <div className="flex flex-wrap gap-2">
            {["Great communication", "Delivered on time", "High quality work", "Professional", "Creative", "Easy to work with", "Exceeded expectations", "Would hire again"].map((tag) => (
              <button
                key={tag}
                className="px-4 py-2 bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 rounded-full text-sm font-medium transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={rating === 0 || isSubmitting}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition-all ${
            rating === 0
              ? "bg-slate-200 text-slate-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white active:scale-[0.98]"
          }`}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Submitting...
            </span>
          ) : (
            "Submit Review"
          )}
        </button>

        <button
          onClick={() => navigate(-1)}
          className="w-full py-4 mt-3 text-slate-500 font-bold hover:text-slate-700 transition-colors"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}

export default ClientReview;
