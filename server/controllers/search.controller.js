const {
  searchTasksService
} = require("../services/search.service");

const searchTasks = async (req, res, next) => {
  try {
    const result = await searchTasksService(
      req.user._id,
      req.query
    );

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  searchTasks,
};