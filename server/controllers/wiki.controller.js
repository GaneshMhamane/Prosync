const {
  createWikiService,
  getWorkspaceWikisService,
  getWikiByIdService,
  updateWikiService,
  deleteWikiService,
  searchWikiService,
  getWikiTreeService,
} = require("../services/wiki.service");

// ================= CREATE WIKI =================

const createWiki = async (req, res, next) => {
  try {
    const wiki = await createWikiService(
      req.body,
      req.user._id
    );

    res.status(201).json({
      success: true,
      message: "Wiki page created successfully",
      wiki,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET WORKSPACE WIKIS =================

const getWorkspaceWikis = async (req, res, next) => {
  try {
    const wikis = await getWorkspaceWikisService(
      req.params.workspaceId
    );

    res.status(200).json({
      success: true,
      count: wikis.length,
      wikis,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET WIKI BY ID =================

const getWikiById = async (req, res, next) => {
  try {
    const wiki = await getWikiByIdService(
      req.params.wikiId
    );

    res.status(200).json({
      success: true,
      wiki,
    });
  } catch (error) {
    next(error);
  }
};

// ================= UPDATE WIKI =================

const updateWiki = async (req, res, next) => {
  try {
    const wiki = await updateWikiService(
      req.params.wikiId,
      req.body,
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: "Wiki page updated successfully",
      wiki,
    });
  } catch (error) {
    next(error);
  }
};

// ================= DELETE (ARCHIVE) WIKI =================

const deleteWiki = async (req, res, next) => {
  try {
    const result = await deleteWikiService(
      req.params.wikiId
    );

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
};

// ================= SEARCH WIKI =================

const searchWiki = async (req, res, next) => {
  try {
    const keyword = req.query.keyword || "";

    const wikis = await searchWikiService(
      req.params.workspaceId,
      keyword
    );

    res.status(200).json({
      success: true,
      count: wikis.length,
      wikis,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET WIKI TREE =================

const getWikiTree = async (req, res, next) => {
  try {
    const tree = await getWikiTreeService(
      req.params.workspaceId
    );

    res.status(200).json({
      success: true,
      count: tree.length,
      tree,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createWiki,
  getWorkspaceWikis,
  getWikiById,
  updateWiki,
  deleteWiki,
  searchWiki,
  getWikiTree,
};