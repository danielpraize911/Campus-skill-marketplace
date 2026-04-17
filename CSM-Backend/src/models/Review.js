import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    // Reviewer and Reviewee
    reviewer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    reviewee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Job Reference
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },

    // Review Details
    rating: {
      type: Number,
      required: [true, "Rating is required"],
      min: 1,
      max: 5,
    },

    // Review Categories (for more detailed feedback)
    categoryRatings: {
      communication: {
        type: Number,
        min: 1,
        max: 5,
      },
      quality: {
        type: Number,
        min: 1,
        max: 5,
      },
      timeliness: {
        type: Number,
        min: 1,
        max: 5,
      },
      professionalism: {
        type: Number,
        min: 1,
        max: 5,
      },
    },

    // Review Content
    title: {
      type: String,
      trim: true,
    },
    comment: {
      type: String,
      required: [true, "Review comment is required"],
      minlength: 10,
      maxlength: 1000,
    },

    // Review Type
    reviewType: {
      type: String,
      enum: ["student-review", "client-review"],
      required: true,
    },

    // Visibility
    isPublic: {
      type: Boolean,
      default: true,
    },

    // Response from reviewee
    response: {
      text: String,
      respondedAt: Date,
    },

    // Timestamps
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

// Index for fast queries
reviewSchema.index({ reviewee: 1, rating: 1 });
reviewSchema.index({ reviewer: 1 });
reviewSchema.index({ job: 1 });

const Review = mongoose.model("Review", reviewSchema);

export default Review;
