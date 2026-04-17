import Job from "../models/Job.js";
import { asyncHandler } from "../middleware/errorHandler.js";

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Public
export const getJobs = asyncHandler(async (req, res, next) => {
  const { category, status, search } = req.query;

  console.log("=== GET JOBS CALLED ===");
  console.log("Query params:", { category, status, search });

  let filter = {};
  if (category) filter.category = category;
  if (status) filter.status = status;

  console.log("Filter:", filter);

  let query = Job.find(filter);

  if (search) {
    query = query.or([
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ]);
  }

  const jobs = await query.populate(
    "client",
    "firstName lastName profilePicture",
  );

  console.log(`Found ${jobs.length} jobs`);
  console.log(
    "Jobs:",
    jobs.map((j) => ({ id: j._id, title: j.title, status: j.status })),
  );

  res.status(200).json({
    success: true,
    count: jobs.length,
    data: jobs,
  });
});

// @desc    Get single job by ID
// @route   GET /api/jobs/:id
// @access  Public
export const getJobById = asyncHandler(async (req, res, next) => {
  const job = await Job.findByIdAndUpdate(
    req.params.id,
    { $inc: { views: 1 } },
    { new: true },
  )
    .populate("client", "firstName lastName profilePicture email")
    .populate("assignedStudent", "firstName lastName profilePicture");

  if (!job) {
    return res.status(404).json({ error: "Job not found" });
  }

  res.status(200).json({
    success: true,
    data: job,
  });
});

// @desc    Create new job
// @route   POST /api/jobs
// @access  Private (Client)
export const createJob = asyncHandler(async (req, res, next) => {
  const {
    title,
    description,
    category,
    budget,
    deadline,
    skillsRequired,
    duration,
    experienceLevel,
  } = req.body;

  console.log("=== CREATE JOB CALLED ===");
  console.log("User ID:", req.user.id);
  console.log("Request body:", req.body);

  // Validation
  if (!title || !description || !category || !budget || !deadline) {
    return res
      .status(400)
      .json({ error: "Please provide all required fields" });
  }

  const job = await Job.create({
    title,
    description,
    category,
    budget,
    deadline,
    skillsRequired,
    duration,
    experienceLevel,
    client: req.user.id,
  });

  console.log("Job created successfully:");
  console.log("Job ID:", job._id);
  console.log("Job status:", job.status);
  console.log("Job client:", job.client);
  console.log("=== END CREATE JOB ===");

  res.status(201).json({
    success: true,
    data: job,
  });
});

// @desc    Update job
// @route   PUT /api/jobs/:id
// @access  Private (Job owner/Admin)
export const updateJob = asyncHandler(async (req, res, next) => {
  let job = await Job.findById(req.params.id);

  if (!job) {
    return res.status(404).json({ error: "Job not found" });
  }

  // Check if user is job owner
  if (job.client.toString() !== req.user.id && req.user.role !== "admin") {
    return res.status(403).json({ error: "Not authorized to update this job" });
  }

  job = await Job.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    data: job,
  });
});

// @desc    Delete job
// @route   DELETE /api/jobs/:id
// @access  Private (Job owner/Admin)
export const deleteJob = asyncHandler(async (req, res, next) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    return res.status(404).json({ error: "Job not found" });
  }

  // Check if user is job owner
  if (job.client.toString() !== req.user.id && req.user.role !== "admin") {
    return res.status(403).json({ error: "Not authorized to delete this job" });
  }

  await Job.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: "Job deleted successfully",
  });
});

// @desc    Apply for job
// @route   POST /api/jobs/:id/apply
// @access  Private (Student)
export const applyForJob = asyncHandler(async (req, res, next) => {
  const { coverLetter } = req.body;
  const job = await Job.findById(req.params.id);

  if (!job) {
    return res.status(404).json({ error: "Job not found" });
  }

  // Check if already applied
  const alreadyApplied = job.applications.find((app) =>
    app.student.equals(req.user.id),
  );

  if (alreadyApplied) {
    return res
      .status(400)
      .json({ error: "You have already applied to this job" });
  }

  // Add application
  job.applications.push({
    student: req.user.id,
    coverLetter,
    status: "pending",
  });

  await job.save();

  res.status(201).json({
    success: true,
    message: "Application submitted successfully",
    data: job,
  });
});

// @desc    Accept application
// @route   PUT /api/jobs/:jobId/accept/:applicationId
// @access  Private (Job owner)
export const acceptApplication = asyncHandler(async (req, res, next) => {
  const { jobId, applicationId } = req.params;

  const job = await Job.findById(jobId);

  if (!job) {
    return res.status(404).json({ error: "Job not found" });
  }

  // Check if user is job owner
  if (job.client.toString() !== req.user.id) {
    return res.status(403).json({ error: "Not authorized" });
  }

  const application = job.applications.id(applicationId);

  if (!application) {
    return res.status(404).json({ error: "Application not found" });
  }

  application.status = "accepted";
  job.assignedStudent = application.student;
  job.status = "in-progress";

  await job.save();

  res.status(200).json({
    success: true,
    message: "Application accepted",
    data: job,
  });
});

// @desc    Get jobs by client
// @route   GET /api/jobs/client/:clientId
// @access  Private
export const getJobsByClient = asyncHandler(async (req, res, next) => {
  const clientId = req.params.clientId;

  console.log("=== GET JOBS BY CLIENT CALLED ===");
  console.log("Client ID from params:", clientId);
  console.log("Client ID type:", typeof clientId);
  console.log("Authenticated user:", req.user?.id);

  // Convert clientId to mongoose ObjectId to ensure proper matching
  const jobs = await Job.find({ client: clientId })
    .populate("client", "firstName lastName profilePicture")
    .lean(); // Use lean() to improve query performance

  console.log(`Found ${jobs.length} jobs for client ${clientId}`);
  console.log(
    "Jobs found:",
    jobs.map((j) => ({
      id: j._id,
      title: j.title,
      status: j.status,
      client: j.client,
      clientId: j.client?._id || j.client,
    })),
  );

  res.status(200).json({
    success: true,
    count: jobs.length,
    data: jobs,
  });
});
