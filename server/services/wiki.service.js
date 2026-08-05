const Wiki = require("../models/Wiki");
const Workspace = require("../models/Workspace");
const Project = require("../models/Project");
const ApiError = require("../utils/ApiError");

// ================= CREATE WIKI =================

const createWikiService = async (data, userId) => {
  const {
    title,
    content,
    workspace,
    project,
    parentPage,
    visibility,
    tags,
  } = data;

  const workspaceExists = await Workspace.findById(workspace);

  if (!workspaceExists) {
    throw new ApiError(404, "Workspace not found");
  }

  if (project) {
    const projectExists = await Project.findById(project);

    if (!projectExists) {
      throw new ApiError(404, "Project not found");
    }
  }

  if (parentPage) {
    const parentExists = await Wiki.findById(parentPage);

    if (!parentExists) {
      throw new ApiError(404, "Parent page not found");
    }
  }

  const slug = title
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");

  const wiki = await Wiki.create({
    title,
    slug,
    content,
    workspace,
    project: project || null,
    parentPage: parentPage || null,
    author: userId,
    contributors: [userId],
    visibility: visibility || "Workspace",
    tags: tags || [],
  });

  return Wiki.findById(wiki._id)
    .populate("author", "firstName lastName")
    .populate("workspace", "name")
    .populate("project", "name");
};

// ================= GET WORKSPACE WIKIS =================

const getWorkspaceWikisService = async (workspaceId) => {
  return Wiki.find({
    workspace: workspaceId,
    isArchived: false,
  })
    .populate("author", "firstName lastName")
    .populate("parentPage", "title")
    .sort({ createdAt: -1 });
};

// ================= GET WIKI =================

const getWikiByIdService = async (wikiId) => {
  const wiki = await Wiki.findById(wikiId)
    .populate("author", "firstName lastName email")
    .populate("contributors", "firstName lastName")
    .populate("workspace", "name")
    .populate("project", "name")
    .populate("parentPage", "title");

  if (!wiki) {
    throw new ApiError(404, "Wiki page not found");
  }

  return wiki;
};

// ================= UPDATE WIKI =================

const updateWikiService = async (
  wikiId,
  data,
  userId
) => {
  const wiki = await Wiki.findById(wikiId);

  if (!wiki) {
    throw new ApiError(404, "Wiki page not found");
  }

  Object.assign(wiki, data);

  if (data.title) {
    wiki.slug = data.title
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-");
  }

  if (
    !wiki.contributors.some(
      (id) => id.toString() === userId.toString()
    )
  ) {
    wiki.contributors.push(userId);
  }

  await wiki.save();

  return wiki;
};

// ================= ARCHIVE WIKI =================

const deleteWikiService = async (wikiId) => {
  const wiki = await Wiki.findById(wikiId);

  if (!wiki) {
    throw new ApiError(404, "Wiki page not found");
  }

  wiki.isArchived = true;

  await wiki.save();

  return {
    message: "Wiki page archived successfully",
  };
};

// ================= SEARCH WIKI =================

const searchWikiService = async (
  workspaceId,
  keyword
) => {
  return Wiki.find({
    workspace: workspaceId,
    isArchived: false,
    $text: {
      $search: keyword,
    },
  }).populate("author", "firstName lastName");
};

// ================= PAGE TREE =================

const getWikiTreeService = async (
  workspaceId
) => {
  return Wiki.find({
    workspace: workspaceId,
    isArchived: false,
  })
    .select(
      "title parentPage slug createdAt updatedAt"
    )
    .sort({ title: 1 });
};

module.exports = {
  createWikiService,
  getWorkspaceWikisService,
  getWikiByIdService,
  updateWikiService,
  deleteWikiService,
  searchWikiService,
  getWikiTreeService,
};