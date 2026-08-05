module.exports = {
    testEnvironment: "node",

    verbose: true,

    testMatch: [
        "**/tests/**/*.test.js"
    ],

    collectCoverage: true,

    collectCoverageFrom: [
        "controllers/**/*.js",
        "services/**/*.js",
        "middleware/**/*.js"
    ],

    coverageDirectory: "coverage",

    setupFilesAfterEnv: [
        "<rootDir>/tests/setup.js"
    ]
};