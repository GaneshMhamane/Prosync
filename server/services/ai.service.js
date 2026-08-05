const AIAssistant = require("../models/AIAssistant");
const Workspace = require("../models/Workspace");
const Project = require("../models/teamProject");
const Task = require("../models/Task");
const ApiError = require("../utils/ApiError");

// ================= GENERATE AI RESPONSE =================

const generateAIResponse = async (
  workspaceId,
  projectId,
  taskId,
  prompt,
  type,
  userId,
) => {
  const workspace = await Workspace.findById(workspaceId);

  if (!workspace) {
    throw new ApiError(404, "Workspace not found");
  }

  if (projectId) {
    const project = await Project.findById(projectId);

    if (!project) {
      throw new ApiError(404, "Project not found");
    }
  }

  if (taskId) {
    const task = await Task.findById(taskId);

    if (!task) {
      throw new ApiError(404, "Task not found");
    }
  }

  let response = "";

  switch (type) {
    case "DESCRIPTION":
      response = `Suggested Description:\n\n${prompt}\n\nThis task should be implemented following coding standards, tested thoroughly, and documented before completion.`;
      break;

    case "SUBTASKS":
      response = `Suggested Subtasks:

1. Analyze requirements
2. Design solution
3. Implement feature
4. Write unit tests
5. Perform integration testing
6. Update documentation
7. Deploy to staging`;
      break;

    case "SUMMARY":
      response = `Task Summary:

This task focuses on completing the requested functionality while maintaining code quality and proper testing.`;
      break;

    case "PRIORITY":
      response = `Recommended Priority: High

Reason:
The task appears to impact core functionality and should be completed before dependent work.`;
      break;

    case "ESTIMATION":
      response = `Estimated Effort:

• Development: 6 hours
• Testing: 2 hours
• Review: 1 hour

Total: 9 hours`;
      break;

    case "SPRINT_PLAN":
      response = `Sprint Recommendation:

Week 1:
- Development

Week 2:
- Testing
- Bug Fixes
- Deployment`;
      break;

    case "BUG_ANALYSIS":
      response = `Possible Root Causes:

• Invalid input
• Missing validation
• Database inconsistency
• API failure
• Permission issue`;
      break;

    default:
      response = "No suggestion available.";
  }

  const history = await AIAssistant.create({
    workspace: workspaceId,
    project: projectId || null,
    task: taskId || null,
    prompt,
    response,
    type,
    requestedBy: userId,
    tokensUsed: response.length,
  });

  return history;
};

// ================= HISTORY =================

const getAIHistoryService = async (workspaceId) => {
  return AIAssistant.find({
    workspace: workspaceId,
  })
    .populate("requestedBy", "firstName lastName")
    .populate("task", "title")
    .sort({ createdAt: -1 });
};

// ================= DELETE =================

const deleteAIHistoryService = async (id) => {
  const history = await AIAssistant.findById(id);

  if (!history) {
    throw new ApiError(404, "History not found");
  }

  await history.deleteOne();

  return {
    message: "History deleted successfully",
  };
};

module.exports = {
  generateAIResponse,
  getAIHistoryService,
  deleteAIHistoryService,
};
