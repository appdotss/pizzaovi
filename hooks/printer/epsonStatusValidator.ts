import { translation } from "@/types/appSetting";

const getValue = (obj: any, path: string) =>
  path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);

interface StatusRule {
  path: string;
  match: string[];
  title: string;
  message?: string;
}

export const printerStatusRules = (translation: translation): StatusRule[] => [
  // Paper
  {
    path: "paper.status",
    match: ["PAPER_EMPTY"],
    title: "Print Error",
    message: translation?.handlingmsg_err_receipt_end,
  },
  {
    path: "paper.status",
    match: ["PAPER_NEAR_END"],
    title: "Print Warning",
    message: translation?.handlingmsg_warn_receipt_near_end,
  },
  // Cover
  {
    path: "coverOpen.status",
    match: ["TRUE"],
    title: "Printer Cover",
    message: translation?.handlingmsg_err_cover_open,
  },
  // Connection / Online

  {
    path: "online.status",
    match: ["FALSE"],
    title: "Printer Offline",
    message: translation?.handlingmsg_err_offline,
  },
  // Error Status
  {
    path: "errorStatus.status",
    match: [
      "MECHANICAL_ERR",
      "AUTOCUTTER_ERR",
      "UNRECOVER_ERR",
      "AUTORECOVER_ERR",
    ],
    title: "Printer Error",
  },
  // Auto Recover Error
  {
    path: "autoRecoverError.status",
    match: [
      "HEAD_OVERHEAT",
      "MOTOR_OVERHEAT",
      "BATTERY_OVERHEAT",
      "WRONG_PAPER",
      "COVER_OPEN",
    ],
    title: "Printer Error",
  },
  // Battery Level
  {
    path: "batteryLevel.status",
    match: ["BATTERY_LEVEL_0"],
    title: "Battery Empty",
    message: "Battery run out",
  },
  {
    path: "batteryLevel.status",
    match: ["BATTERY_LEVEL_1"],
    title: "Battery Low",
    message: "Battery almost run out",
  },
  // Unrecover Error
  {
    path: "unrecoverError.status",
    match: ["HIGH_VOLTAGE_ERR", "LOW_VOLTAGE_ERR"],
    title: "Power Error",
  },
];

export const validatePrinterStatus = (
  status: any,
  translation: translation
) => {
  const rules = printerStatusRules(translation);
  const errors: { title: string; message: string }[] = [];

  for (const rule of rules) {
    const value = getValue(status, rule.path);
    if (rule.match.includes(value)) {
      let message = rule.message;

      // If translation is missing, try to get message from status object
      if (!message) {
        // Assume key.message corresponds to key.status
        // e.g. path "paper.status" -> "paper.message"
        const messagePath = rule.path.replace(".status", ".message");
        const statusMessage = getValue(status, messagePath);
        message = statusMessage;
      }

      // Fallback if still empty
      if (!message) {
        message = "Unknown error occurred";
      }

      errors.push({ title: rule.title, message });
    }
  }

  return {
    ok: errors.length === 0,
    errors,
  };
};
