module.exports = {
  Owner: [
    "workspace:create",
    "workspace:update",
    "workspace:delete",

    "project:create",
    "project:update",
    "project:delete",

    "task:create",
    "task:update",
    "task:delete",

    "team:invite",
    "team:update",
    "team:remove",

    "reports:view",
  ],

  Admin: [
    "workspace:update",

    "project:create",
    "project:update",
    "project:delete",

    "task:create",
    "task:update",
    "task:delete",

    "team:invite",
    "team:update",

    "reports:view",
  ],

  Member: [
    "project:create",

    "task:create",
    "task:update",

    "reports:view",
  ],

  Guest: [],
};