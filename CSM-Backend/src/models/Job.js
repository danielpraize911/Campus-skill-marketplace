import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    // Job Details
    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Job description is required"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "design",
        "programming",
        "writing",
        "tutoring",
        "marketing",
        "data-entry",
        "research",
        "other",
      ],
    },

    // Client Information
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Budget and Payment
    budget: {
      type: Number,
      required: [true, "Budget is required"],
      min: 0,
    },
    currency: {
      type: String,
      default: "USD",
    },

    // Job Status
    status: {
      type: String,
      enum: ["open", "in-progress", "completed", "cancelled"],
      default: "open",
    },

    // Assigned Student
    assignedStudent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // Job Specifications
    deadline: {
      type: Date,
      required: [true, "Deadline is required"],
    },
    skillsRequired: [
      {
        type: String,
        trim: true,
      },
    ],
    duration: {
      type: String,
      enum: ["less-than-week", "one-to-two-weeks", "one-month", "ongoing"],
      default: "one-to-two-weeks",
    },
    experienceLevel: {
      type: String,
      enum: ["beginner", "intermediate", "expert"],
      default: "beginner",
    },

    // Applications
    applications: [
      {
        student: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        coverLetter: String,
        appliedAt: {
          type: Date,
          default: Date.now,
        },
        status: {
          type: String,
          enum: ["pending", "accepted", "rejected"],
          default: "pending",
        },
      },
    ],

    // Attachments
    attachments: [
      {
        url: String,
        filename: String,
      },
    ],

    // Metadata
    views: {
      type: Number,
      default: 0,
    },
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

// Index for search and filtering
jobSchema.index({ title: "text", description: "text", category: 1, status: 1 });

const Job = mongoose.model("Job", jobSchema);

export default Job;
