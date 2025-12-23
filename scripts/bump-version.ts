import fs from "fs";
import path from "path";
import inquirer from "inquirer";
import { execSync } from "child_process";

const configPath = path.resolve("app.config.ts");
const packageJsonPath = path.resolve("package.json");
const androidFolderPath = path.resolve("../android");

// Read config and package.json
let configFile = fs.readFileSync(configPath, "utf-8");
let packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf-8"));

// Regex patterns to match version and environment
const versionRegex = /const VERSION = "(\d+)\.(\d+)\.(\d+)";/;
const envRegex = /const APP_ENV = "(.*?)";/;

// Extract current version and environment
const versionMatch = configFile.match(versionRegex);
const envMatch = configFile.match(envRegex);

if (!versionMatch || !envMatch) {
  console.error("❌ VERSION or APP_ENV not found in app.config.ts");
  process.exit(1);
}

let [major, minor, patch] = versionMatch.slice(1).map(Number);
let currentEnv = envMatch[1];

// Prompt user for version bump and environment
inquirer
  .prompt([
    {
      type: "list",
      name: "bumpType",
      message: "Select the version increment:",
      choices: [
        { name: `🔵 Major (${major + 1}.0.0)`, value: "major" },
        { name: `🟢 Minor (${major}.${minor + 1}.0)`, value: "minor" },
        { name: `🟡 Patch (${major}.${minor}.${patch + 1})`, value: "patch" },
        { name: "⏭ Skip version update", value: "skip" },
      ],
    },
    {
      type: "list",
      name: "envType",
      message: "Select the environment:",
      choices: [
        { name: "🛠 QA", value: "QA" },
        { name: "🚀 Staging", value: "Staging" },
        { name: "🌍 Production", value: "Production" },
      ],
      default: currentEnv,
    },
  ])
  .then((answers) => {
    let versionUpdated = false;
    let newVersion = `${major}.${minor}.${patch}`;

    // Handle version bump
    if (answers.bumpType !== "skip") {
      switch (answers.bumpType) {
        case "major":
          major += 1;
          minor = 0;
          patch = 0;
          break;
        case "minor":
          minor += 1;
          patch = 0;
          break;
        case "patch":
          patch += 1;
          break;
      }
      newVersion = `${major}.${minor}.${patch}`;
      const newVersionConst = `const VERSION = "${newVersion}";`;

      configFile = configFile.replace(versionRegex, newVersionConst);
      fs.writeFileSync(configPath, configFile);
      console.log(`✅ Updated VERSION in app.config.ts to ${newVersion}`);

      packageJson.version = newVersion;
      fs.writeFileSync(
        packageJsonPath,
        JSON.stringify(packageJson, null, 2) + "\n"
      );
      console.log(`✅ Updated VERSION in package.json to ${newVersion}`);

      console.log(`🔄 Updating package-lock.json...`);
      execSync("npm install", { stdio: "inherit" });

      console.log(`🎉 Version updated to ${newVersion} and ready to build! 🚀`);
      versionUpdated = true;
    } else {
      console.log("⏭ Skipping version update...");
    }

    // Always update APP_ENV
    const newEnv = `const APP_ENV = "${answers.envType}";`;
    let updatedConfigFile = fs
      .readFileSync(configPath, "utf-8")
      .replace(envRegex, newEnv);
    fs.writeFileSync(configPath, updatedConfigFile);
    console.log(`✅ Updated APP_ENV in app.config.ts to ${answers.envType}`);

    // If the version was updated, delete the android folder and run expo prebuild
    if (versionUpdated) {
      if (fs.existsSync(androidFolderPath)) {
        console.log("🗑 Deleting ./android folder...");
        fs.rmSync(androidFolderPath, { recursive: true, force: true });
        console.log("✅ ./android folder deleted successfully!");
      }

      console.log("⚙ Running `npx expo prebuild --platform android`...");
      execSync("npx expo prebuild --platform android", { stdio: "inherit" });
      console.log("✅ Expo prebuild completed!");
    }
  })
  .catch((error) => {
    console.error("❌ Error:", error);
    process.exit(1);
  });