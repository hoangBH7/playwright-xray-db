import type { AxiosProxyConfig } from "axios";
import type { XrayFields } from "./cloud.types";

export type JiraXrayStatusMapping = {
  passed: string;
  failed: string;
  skipped: string;
  timedOut: string;
  interrupted: string;
};

export interface XrayOptions {
  jira: {
    url: string;
    // type: "cloud";
    apiVersion: string;
  };
  cloud?: {
    client_id?: string;
    client_secret?: string;
    xrayUrl?: string;
  };
  projectKey: string;
  testPlan: string;
  testExecution?: string;
  revision?: string;
  description?: string;
  testEnvironments?: string[];
  version?: string;
  debug: boolean;
  proxy?: AxiosProxyConfig;
  uploadScreenShot?: boolean;
  uploadTrace?: boolean;
  uploadVideo?: boolean;
  markFlakyWith?: string;
  stepCategories?: string[];
  summary?: string;
  dryRun?: boolean;
  runResult?: boolean;
  limitEvidenceSize?: number;
  projectsToExclude?: string | string[];
  jiraXrayStatusMapping?: Partial<JiraXrayStatusMapping>;
  executedBy?: string;
  useMultipart?: boolean;
  multiPart: {
    xrayFields?: XrayFields;
    multiPartUrl?: string;
    project?: { id: string };
    issuetype?: { id: string };
    components?: { name: string }[];
  };
}
