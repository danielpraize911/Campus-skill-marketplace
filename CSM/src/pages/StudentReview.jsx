import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// ─── Icons ─────────────────────────────────────────────────────────────────
const ArrowLeftIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);
const DotsIcon = () => (
  <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01" />
  </svg>
);
const ThumbUpIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
  </svg>
);
const ChatIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);

// ─── Initial Reviews Data ────────────────────────────────────────────────────
const INITIAL_REVIEWS = [
  {
    id: 1,
    name: "Sarah Johnson",
    initials: null,
    avatar: "https://i.pravatar.cc/150?img=44",
    badge: "Verified Buyer",
    date: "2 days ago",
    rating: 5,
    text: "Absolutely amazing experience! The service was prompt and the quality exceeded my expectations. I will definitely be recommending this to my colleagues.",
    helpful: 24,
    color: null,
  },
  {
    id: 2,
    name: "Michael Chen",
    initials: null,
    avatar: "https://i.pravatar.cc/150?img=68",
    badge: "Verified Client",
    date: "1 week ago",
    rating: 4,
    text: "Very good overall. The UI is clean and intuitive. Had a few small points that needed revision but all were handled quickly and professionally.",
    helpful: 11,
    color: null,
  },
  {
    id: 3,
    name: "Elena Kostic",
    initials: "EK",
    avatar: null,
    badge: "Verified Client",
    date: "2 weeks ago",
    rating: 5,
    text: "Best in class service. The attention to detail is remarkable.",
    helpful: 15,
    color: "#1C4ED8",
  },
];

const RATING_BREAKDOWN = [
  { star: 5, pct: 85 },
  { star: 4, pct: 10 },
  { star: 3, pct: 3 },
  { star: 2, pct: 1 },
  { star: 1, pct: 1 },
];

// ─── Star Selector ──────────────────────────────────────────────────────────
function StarSelector({ value, onChange }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-2 justify-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          className="transition-transform active:scale-90"
        >
          <svg
            className={`w-9 h-9 transition-colors ${
              star <= (hovered || value) ? "text-yellow-400" : "text-slate-200"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </button>
      ))}
    </div>
  );
}

// ─── Inline Stars (read-only) ─────────────────────────────────────────────
function Stars({ value, size = "sm" }) {
  const cls = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";
  return (
    <span className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} className={`${cls} ${s <= value ? "text-yellow-400" : "text-slate-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────
function StudentReview() {
  const navigate = useNavigate();
  const location = useLocation();
  const completedId = location.state?.completedId;
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [newRating, setNewRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [likedIds, setLikedIds] = useState([]);

  const totalReviews = reviews.length + 2450 - 3;
  const avgRating = (
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  ).toFixed(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newRating === 0 || !reviewText.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      const newReview = {
        id: Date.now(),
        name: "You",
        initials: "YO",
        avatar: null,
        badge: "Verified Client",
        date: "Just now",
        rating: newRating,
        text: reviewText.trim(),
        helpful: 0,
        color: "#1C4ED8",
      };
      setReviews((prev) => [newReview, ...prev]);
      setIsSubmitting(false);
      setSubmitted(true);
      setNewRating(0);
      setReviewText("");
      // After showing success, go back to jobs with completedId so the Completed tab updates
      setTimeout(() => {
        navigate("/student-jobs", { state: { completedId } });
      }, 2000);
    }, 1200);
  };

  const toggleLike = (id) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setReviews((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, helpful: likedIds.includes(id) ? r.helpful - 1 : r.helpful + 1 }
          : r
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans">

      {/* ─── Header ─── */}
      <div className="bg-white px-5 py-4 flex items-center justify-between border-b border-slate-100 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/student-jobs", { state: { completedId } })}
            className="p-2 -ml-2 rounded-full hover:bg-slate-50 transition text-slate-700">
            <ArrowLeftIcon />
          </button>
          <h1 className="text-[18px] font-black text-slate-900">Reviews & Ratings</h1>
        </div>
        <button 
          onClick={() => alert("More options coming soon")}
          className="p-2 rounded-full hover:bg-slate-50 transition"
        >
          <DotsIcon />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-5 pb-24 space-y-5 max-w-2xl mx-auto w-full">

        {/* ─── Rating Summary Card ─── */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <div className="flex items-center gap-6">
            {/* Big Score */}
            <div className="flex-shrink-0 text-center">
              <p className="text-5xl font-black text-[#1C4ED8] leading-none">{avgRating}</p>
              <Stars value={Math.round(parseFloat(avgRating))} size="md" />
              <p className="text-[11px] font-bold text-slate-400 mt-1">{(totalReviews).toLocaleString()} Reviews</p>
            </div>

            {/* Breakdown Bars */}
            <div className="flex-1 space-y-1.5">
              {RATING_BREAKDOWN.map(({ star, pct }) => (
                <div key={star} className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-500 w-2">{star}</span>
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#1C4ED8] rounded-full transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400 w-7 text-right">{pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ─── Write a Review Card ─── */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <h2 className="text-[16px] font-black text-slate-900 mb-4">Write a Review</h2>

          {submitted ? (
            <div className="text-center py-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-[15px] font-extrabold text-slate-900">Review Submitted!</p>
              <p className="text-sm text-slate-400 font-medium mt-1">Thank you for your feedback.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <StarSelector value={newRating} onChange={setNewRating} />

              {newRating > 0 && (
                <p className="text-center text-sm font-bold text-slate-500 -mt-1">
                  {["", "Poor", "Fair", "Good", "Very Good", "Excellent"][newRating]}
                </p>
              )}

              <div className="bg-[#F8F9FB] rounded-xl border border-slate-200 focus-within:border-blue-400 focus-within:bg-white transition-all">
                <textarea
                  rows={4}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share your experience with this service..."
                  className="w-full bg-transparent px-4 pt-3 pb-3 text-[14px] font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none resize-none leading-relaxed"
                />
              </div>

              <button
                type="submit"
                disabled={newRating === 0 || !reviewText.trim() || isSubmitting}
                className={`w-full py-3.5 font-extrabold text-[15px] rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                  newRating === 0 || !reviewText.trim()
                    ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                    : isSubmitting
                    ? "bg-blue-400 text-white cursor-not-allowed"
                    : "bg-[#1C4ED8] hover:bg-blue-700 text-white shadow-md shadow-blue-200"
                }`}
              >
                {isSubmitting ? (
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                ) : (
                  <>Submit Review <span className="ml-1">›</span></>
                )}
              </button>
            </form>
          )}
        </div>

        {/* ─── Recent Reviews ─── */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <h2 className="text-[17px] font-black text-slate-900">Recent Reviews</h2>
            <button className="text-[13px] font-bold text-[#1C4ED8] flex items-center gap-1 hover:text-blue-700 transition">
              Sort by: Most Recent
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
                {/* Reviewer Row */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-slate-200">
                      {review.avatar ? (
                        <img src={review.avatar} alt={review.name} className="w-full h-full object-cover" />
                      ) : (
                        <div
                          className="w-full h-full flex items-center justify-center text-white text-sm font-extrabold"
                          style={{ backgroundColor: review.color || "#64748b" }}
                        >
                          {review.initials}
                        </div>
                      )}
                    </div>
                    <div>
                      <p className="text-[14px] font-extrabold text-slate-900 leading-tight">{review.name}</p>
                      <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                        {review.badge} · {review.date}
                      </p>
                    </div>
                  </div>
                  {/* Rating badge */}
                  <div className="flex items-center gap-1 bg-yellow-50 border border-yellow-100 px-2 py-1 rounded-lg flex-shrink-0">
                    <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-[12px] font-extrabold text-slate-700">{review.rating}.0</span>
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-[14px] font-medium text-slate-600 leading-relaxed mb-4">{review.text}</p>

                {/* Actions */}
                <div className="flex items-center gap-4 border-t border-slate-50 pt-3">
                  <button
                    onClick={() => toggleLike(review.id)}
                    className={`flex items-center gap-1.5 text-[12px] font-bold transition-colors ${
                      likedIds.includes(review.id) ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    <ThumbUpIcon />
                    {review.helpful > 0 ? `${review.helpful} Helpful` : "Helpful"}
                  </button>
                  <button 
                    onClick={() => alert("Reply feature coming soon")}
                    className="flex items-center gap-1.5 text-[12px] font-bold text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    <ChatIcon />
                    Reply
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default StudentReview;
