import type { PlaywrightTestConfig } from "@playwright/test";

const config: PlaywrightTestConfig = {
  reporter: [
    [
      "./src/index.ts",
      {
        jira: {
          url: "https://shbbank.atlassian.net/",
          apiVersion: "1.0",
        },
        cloud: {
          client_id: "A5EC79888DBA41A9A8B4D1361358CABF",
          client_secret: "369871c73dd55e3b6381928f32ac6bb0546379ff14871b20a19df04409aef4ef",
        },
        uploadScreenShot: true,
        uploadTrace: true,
        uploadVideo: true,
        projectKey: "CP",
        testPlan: "CP-1181",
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
