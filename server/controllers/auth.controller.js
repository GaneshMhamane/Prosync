const {
  registerUserService,
  loginUserService,
  getCurrentUserService,
  updateProfileService,
  changePasswordService,
} = require("../temp_services/auth.service");

// ================= REGISTER =================

const registerUser = async (req, res, next) => {
  try {
    const result = await registerUserService(req.body);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token: result.token,
      user: result.user,
    });
  } catch (error) {
    next(error);
  }
};

// ================= LOGIN =================

const loginUser = async (req, res, next) => {
  try {
    const result = await loginUserService(req.body);

    res.status(200).json({
      success: true,
      message: "Login successful",
      token: result.token,
      user: result.user,
    });
  } catch (error) {
    next(error);
  }
};

// ================= CURRENT USER =================

const getCurrentUser = async (req, res, next) => {
  try {
    const user = await getCurrentUserService(req.user._id);

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

// ================= UPDATE PROFILE =================

const updateProfile = async (req, res, next) => {
  try {
    const user = await updateProfileService(req.user._id, req.body);

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};

// ================= CHANGE PASSWORD =================

const changePassword = async (req, res, next) => {
  try {
    const result = await changePasswordService(req.user._id, req.body);

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser,
  updateProfile,
  changePassword,
};
