const {
  generateAIResponse,
  getAIHistoryService,
  deleteAIHistoryService,
} = require("../services/ai.service");

// ================= DESCRIPTION =================

const generateDescription = async (req, res, next) => {
  try {
    const { workspaceId, projectId, taskId, prompt } = req.body;

    const result = await generateAIResponse(
      workspaceId,
      projectId,
      taskId,
      prompt,
      "DESCRIPTION",
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: "Description generated successfully",
      result,
    });
  } catch (error) {
    next(error);
  }
};

// ================= SUBTASKS =================

const generateSubtasks = async (req, res, next) => {
  try {
    const { workspaceId, projectId, taskId, prompt } = req.body;

    const result = await generateAIResponse(
      workspaceId,
      projectId,
      taskId,
      prompt,
      "SUBTASKS",
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: "Subtasks generated successfully",
      result,
    });
  } catch (error) {
    next(error);
  }
};

// ================= SUMMARY =================

const generateSummary = async (req, res, next) => {
  try {
    const { workspaceId, projectId, taskId, prompt } = req.body;

    const result = await generateAIResponse(
      workspaceId,
      projectId,
      taskId,
      prompt,
      "SUMMARY",
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: "Summary generated successfully",
      result,
    });
  } catch (error) {
    next(error);
  }
};

// ================= PRIORITY =================

const generatePriority = async (req, res, next) => {
  try {
    const { workspaceId, projectId, taskId, prompt } = req.body;

    const result = await generateAIResponse(
      workspaceId,
      projectId,
      taskId,
      prompt,
      "PRIORITY",
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: "Priority recommendation generated successfully",
      result,
    });
  } catch (error) {
    next(error);
  }
};

// ================= ESTIMATION =================

const generateEstimate = async (req, res, next) => {
  try {
    const { workspaceId, projectId, taskId, prompt } = req.body;

    const result = await generateAIResponse(
      workspaceId,
      projectId,
      taskId,
      prompt,
      "ESTIMATION",
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: "Estimation generated successfully",
      result,
    });
  } catch (error) {
    next(error);
  }
};

// ================= SPRINT PLAN =================

const generateSprintPlan = async (req, res, next) => {
  try {
    const { workspaceId, projectId, taskId, prompt } = req.body;

    const result = await generateAIResponse(
      workspaceId,
      projectId,
      taskId,
      prompt,
      "SPRINT_PLAN",
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: "Sprint plan generated successfully",
      result,
    });
  } catch (error) {
    next(error);
  }
};

// ================= BUG ANALYSIS =================

const generateBugAnalysis = async (req, res, next) => {
  try {
    const { workspaceId, projectId, taskId, prompt } = req.body;

    const result = await generateAIResponse(
      workspaceId,
      projectId,
      taskId,
      prompt,
      "BUG_ANALYSIS",
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: "Bug analysis generated successfully",
      result,
    });
  } catch (error) {
    next(error);
  }
};

// ================= HISTORY =================

const getAIHistory = async (req, res, next) => {
  try {
    const history = await getAIHistoryService(
      req.params.workspaceId
    );

    res.status(200).json({
      success: true,
      count: history.length,
      history,
    });
  } catch (error) {
    next(error);
  }
};

// ================= DELETE HISTORY =================

const deleteAIHistory = async (req, res, next) => {
  try {
    const result = await deleteAIHistoryService(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  generateDescription,
  generateSubtasks,
  generateSummary,
  generatePriority,
  generateEstimate,
  generateSprintPlan,
  generateBugAnalysis,
  getAIHistory,
  deleteAIHistory,
};