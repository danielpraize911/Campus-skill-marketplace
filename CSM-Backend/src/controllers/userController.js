import User from "../models/User.js";
import { asyncHandler } from "../middleware/errorHandler.js";

// @desc    Get all users
// @route   GET /api/users
// @access  Admin
export const getUsers = asyncHandler(async (req, res, next) => {
  const users = await User.find().select("-password");

  res.status(200).json({
    success: true,
    count: users.length,
    data: users,
  });
});

// @desc    Get single user by ID
// @route   GET /api/users/:id
// @access  Private
export const getUserById = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id).select("-password");

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.status(200).json({
    success: true,
    data: user,
  });
});

// @desc    Update user profile
// @route   PUT /api/users/:id
// @access  Private
export const updateUser = asyncHandler(async (req, res, next) => {
  const {
    firstName,
    lastName,
    bio,
    location,
    phone,
    skills,
    profilePicture,
    department,
    university,
    level,
    experiences,
    portfolioLink,
    linkedinProfile,
    portfolioItems,
    company,
    companyName,
    companyWebsite,
    position,
  } = req.body;

  console.log("=== UPDATE USER CALLED ===");
  console.log("User ID:", req.params.id);
  console.log("Request body:", req.body);
  console.log(
    "Received - department:",
    department,
    "university:",
    university,
    "level:",
    level,
    "position:",
    position,
  );

  // Prevent password updates here
  if (req.body.password) {
    return res
      .status(400)
      .json({ error: "Cannot update password with this route" });
  }

  const updateData = {};

  // Add fields to updateData if they exist in the request body
  if (firstName !== undefined) updateData.firstName = firstName;
  if (lastName !== undefined) updateData.lastName = lastName;
  if (bio !== undefined) updateData.bio = bio;
  if (location !== undefined) updateData.location = location;
  if (phone !== undefined) updateData.phone = phone;
  if (skills !== undefined) updateData.skills = skills;
  if (profilePicture !== undefined) updateData.profilePicture = profilePicture;
  if (department !== undefined) updateData.department = department;
  if (university !== undefined) updateData.university = university;
  if (level !== undefined) updateData.level = level;
  if (experiences !== undefined) updateData.experiences = experiences;
  if (portfolioLink !== undefined) updateData.portfolioLink = portfolioLink;
  if (linkedinProfile !== undefined)
    updateData.linkedinProfile = linkedinProfile;
  if (portfolioItems !== undefined) updateData.portfolioItems = portfolioItems;
  if (company !== undefined) updateData.company = company;
  if (companyName !== undefined) updateData.companyName = companyName;
  if (companyWebsite !== undefined) updateData.companyWebsite = companyWebsite;
  if (position !== undefined) updateData.position = position;

  console.log("updateData being saved:", updateData);
  console.log(
    "updateData - department:",
    updateData.department,
    "university:",
    updateData.university,
    "level:",
    updateData.level,
    "position:",
    updateData.position,
  );

  const user = await User.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
    runValidators: true,
  }).select("-password");

  console.log(
    "After update - user.department:",
    user?.department,
    "user.university:",
    user?.university,
    "user.level:",
    user?.level,
    "user.position:",
    user?.position,
  );
  console.log("=== END UPDATE ===");

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.status(200).json({
    success: true,
    data: user,
  });
});

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/Admin
export const deleteUser = asyncHandler(async (req, res, next) => {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.status(200).json({
    success: true,
    message: "User deleted successfully",
  });
});

// @desc    Get user profile
// @route   GET /api/users/profile/:userId
// @access  Public
export const getUserProfile = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.userId).select("-password");

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.status(200).json({
    success: true,
    data: user,
  });
});

// @desc    Search users by role
// @route   GET /api/users/role/:role
// @access  Public
export const getUsersByRole = asyncHandler(async (req, res, next) => {
  const { role } = req.params;

  if (!["student", "client", "admin"].includes(role)) {
    return res.status(400).json({ error: "Invalid role" });
  }

  const users = await User.find({ role }).select("-password");

  res.status(200).json({
    success: true,
    count: users.length,
    data: users,
  });
});

// @desc    Update user rating
// @route   PUT /api/users/:id/rating
// @access  Private/Admin
export const updateUserRating = asyncHandler(async (req, res, next) => {
  const { newRating } = req.body;

  if (newRating < 0 || newRating > 5) {
    return res.status(400).json({ error: "Rating must be between 0 and 5" });
  }

  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  user.rating = newRating;
  await user.save();

  res.status(200).json({
    success: true,
    data: user,
  });
});

// @desc    Get top-rated users
// @route   GET /api/users/top/rated
// @access  Public
export const getTopRatedUsers = asyncHandler(async (req, res, next) => {
  const users = await User.find()
    .sort({ rating: -1 })
    .limit(10)
    .select("-password");

  res.status(200).json({
    success: true,
    count: users.length,
    data: users,
  });
});
