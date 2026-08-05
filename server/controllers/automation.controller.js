const {
  createAutomationService,
  getWorkspaceAutomationsService,
  getAutomationByIdService,
  updateAutomationService,
  deleteAutomationService,
  toggleAutomationService,
} = require("../services/automation.service");

// ================= CREATE AUTOMATION =================

const createAutomation = async (req, res, next) => {
  try {
    const automation = await createAutomationService(
      req.body,
      req.user._id
    );

    res.status(201).json({
      success: true,
      message: "Automation created successfully",
      automation,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET WORKSPACE AUTOMATIONS =================

const getWorkspaceAutomations = async (req, res, next) => {
  try {
    const automations =
      await getWorkspaceAutomationsService(
        req.params.workspaceId
      );

    res.status(200).json({
      success: true,
      count: automations.length,
      automations,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET AUTOMATION BY ID =================

const getAutomationById = async (req, res, next) => {
  try {
    const automation = await getAutomationByIdService(
      req.params.automationId
    );

    res.status(200).json({
      success: true,
      automation,
    });
  } catch (error) {
    next(error);
  }
};

// ================= UPDATE AUTOMATION =================

const updateAutomation = async (req, res, next) => {
  try {
    const automation =
      await updateAutomationService(
        req.params.automationId,
        req.body
      );

    res.status(200).json({
      success: true,
      message: "Automation updated successfully",
      automation,
    });
  } catch (error) {
    next(error);
  }
};

// ================= DELETE AUTOMATION =================

const deleteAutomation = async (req, res, next) => {
  try {
    const result =
      await deleteAutomationService(
        req.params.automationId
      );

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
};

// ================= TOGGLE AUTOMATION =================

const toggleAutomation = async (req, res, next) => {
  try {
    const automation =
      await toggleAutomationService(
        req.params.automationId
      );

    res.status(200).json({
      success: true,
      message: `Automation ${
        automation.isEnabled ? "enabled" : "disabled"
      } successfully`,
      automation,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAutomation,
  getWorkspaceAutomations,
  getAutomationById,
  updateAutomation,
  deleteAutomation,
  toggleAutomation,
};