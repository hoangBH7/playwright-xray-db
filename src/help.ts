import type { TestStatus } from "@playwright/test/reporter";
import { XrayCloudStatus } from "./types/cloud.types";

class Help {
  constructor() {
  }

  convertPwStatusToXray(status: TestStatus): string {
        return XrayCloudStatus[status];
  }

  getFormatData(date: Date) {
      return date.toISOString();
  }

  convertMsToTime(milliseconds: number) {
    let seconds = Math.floor(milliseconds / 1000);
    let minutes = Math.floor(seconds / 60);
    let hours = Math.floor(minutes / 60);

    seconds = seconds % 60;
    minutes = minutes % 60;
    hours = hours % 24;

    let out = "";

    out += hours.toString() !== "0" ? `${hours.toString()}h ` : "";
    out += minutes.toString() !== "0" ? `${minutes.toString()}m ` : "";
    out += seconds.toString() !== "0" ? `${seconds.toString()}s ` : "";

    return out;
  }
}

export default Help;
