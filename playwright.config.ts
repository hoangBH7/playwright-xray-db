import type { PlaywrightTestConfig } from "@playwright/test";

const requiredEnv = (name: string) => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

const config: PlaywrightTestConfig = {
  reporter: [
    [
      "./src/index.ts",
      {
        jira: {
          url: requiredEnv("JIRA_URL"),
          apiVersion: "1.0",
        },
        cloud: {
          client_id: requiredEnv("XRAY_CLIENT_ID"),
          client_secret: requiredEnv("XRAY_CLIENT_SECRET"),
        },
        uploadScreenShot: true,
        uploadTrace: true,
        uploadVideo: true,
        projectKey: requiredEnv("XRAY_PROJECT_KEY"),
        testPlan: requiredEnv("XRAY_TEST_PLAN"),
        testExecution: process.env.XRAY_TEST_EXECUTION,
      },
    ],
  ],
  use: {
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "Chrome",
      use: {
        browserName: "chromium",
        channel: "chrome",
      },
    },
  ],
};
export default config;
