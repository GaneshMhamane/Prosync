const User = require("../models/User");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken");
const ApiError = require("../utils/ApiError");

// ================= REGISTER =================

const registerUserService = async (userData) => {
  const { firstName, lastName, username, email, password } = userData;

  // Validate input
  if (!firstName || !lastName || !username || !email || !password) {
    throw new ApiError(400, "All fields are required");
  }

  // Check if email or username already exists
  const existingUser = await User.findOne({
    $or: [{ email }, { username }],
  });

  if (existingUser) {
    throw new ApiError(400, "Email or Username already exists");
  }

  // Hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  // Create user
  const user = await User.create({
    firstName,
    lastName,
    username,
    email,
    password: hashedPassword,
  });

  // Generate JWT token
  const token = generateToken(user._id);

  // Remove password from response
  const userResponse = user.toObject();
  delete userResponse.password;

  return {
    token,
    user: userResponse,
  };
};

// ================= LOGIN =================

const loginUserService = async (userData) => {
  const { email, password } = userData;

  // Validate input
  if (!email || !password) {
    throw new ApiError(400, "Email and Password are required");
  }

  // Find user
  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(401, "Invalid Email or Password");
  }

  // Compare password
  const isPasswordMatched = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordMatched) {
    throw new ApiError(401, "Invalid Email or Password");
  }

  // Update last login
  user.lastLogin = new Date();
  await user.save();

  // Generate JWT token
  const token = generateToken(user._id);

  // Remove password from response
  const userResponse = user.toObject();
  delete userResponse.password;

  return {
    token,
    user: userResponse,
  };
};

// ================= CURRENT USER =================

const getCurrentUserService = async (userId) => {
  const user = await User.findById(userId).select("-password");

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user;
};

// ================= UPDATE PROFILE =================

const updateProfileService = async (userId, profileData) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const {
    firstName,
    lastName,
    email,
    bio,
    avatar,
    timezone,
    theme,
  } = profileData;

  // If email is being changed, make sure it's not already taken
  if (email !== undefined && email !== user.email) {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new ApiError(400, "Email already in use");
    }

    user.email = email;
  }

  if (firstName !== undefined) user.firstName = firstName;
  if (lastName !== undefined) user.lastName = lastName;
  if (bio !== undefined) user.bio = bio;
  if (avatar !== undefined) user.avatar = avatar;
  if (timezone !== undefined) user.timezone = timezone;
  if (theme !== undefined) user.theme = theme;

  await user.save();

  const userResponse = user.toObject();
  delete userResponse.password;

  return userResponse;
};

// ================= CHANGE PASSWORD =================

const changePasswordService = async (userId, passwordData) => {
  const { currentPassword, newPassword } = passwordData;

  if (!currentPassword || !newPassword) {
    throw new ApiError(400, "Current and new password are required");
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const isPasswordMatched = await bcrypt.compare(
    currentPassword,
    user.password
  );

  if (!isPasswordMatched) {
    throw new ApiError(401, "Current password is incorrect");
  }

  const salt = await bcrypt.genSalt(10);
  user.password = await bcrypt.hash(newPassword, salt);

  await user.save();

  return { message: "Password changed successfully" };
};

module.exports = {
  registerUserService,
  loginUserService,
  getCurrentUserService,
  updateProfileService,
  changePasswordService,
};