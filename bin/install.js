#!/usr/bin/env node

const fs = require("fs");
const os = require("os");
const path = require("path");

const SKILL_NAME = "software-planner";
const PACKAGE_ROOT = path.resolve(__dirname, "..");
const DEFAULT_TARGET_ROOT = path.join(os.homedir(), ".codex", "skills");

const args = process.argv.slice(2);

function printHelp() {
  console.log(`
Software Planner skill installer

Usage:
  npx github:samarameneses/software_planner
  npx github:samarameneses/software_planner -- --force
  npx github:samarameneses/software_planner -- --target ~/.codex/skills

Options:
  --target <dir>  Skills directory to install into. Default: ~/.codex/skills
  --force         Replace existing installation if present.
  --help          Show this help message.
`);
}

function parseArgs(argv) {
  const options = {
    targetRoot: DEFAULT_TARGET_ROOT,
    force: false
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--help" || arg === "-h") {
      options.help = true;
      continue;
    }

    if (arg === "--force" || arg === "-f") {
      options.force = true;
      continue;
    }

    if (arg === "--target") {
      const value = argv[index + 1];
      if (!value) {
        throw new Error("--target requires a directory path.");
      }
      options.targetRoot = expandHome(value);
      index += 1;
      continue;
    }

    throw new Error(`Unknown option: ${arg}`);
  }

  return options;
}

function expandHome(inputPath) {
  if (inputPath === "~") {
    return os.homedir();
  }

  if (inputPath.startsWith("~/")) {
    return path.join(os.homedir(), inputPath.slice(2));
  }

  return path.resolve(inputPath);
}

function copyDirectory(source, target) {
  fs.mkdirSync(target, { recursive: true });

  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const targetPath = path.join(target, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(sourcePath, targetPath);
      continue;
    }

    if (entry.isFile()) {
      fs.copyFileSync(sourcePath, targetPath);
    }
  }
}

function install() {
  const options = parseArgs(args);

  if (options.help) {
    printHelp();
    return;
  }

  const targetRoot = expandHome(options.targetRoot);
  const targetDir = path.join(targetRoot, SKILL_NAME);
  const requiredFiles = ["SKILL.md", "templates", "references"];

  for (const fileName of requiredFiles) {
    if (!fs.existsSync(path.join(PACKAGE_ROOT, fileName))) {
      throw new Error(`Package is missing required file or directory: ${fileName}`);
    }
  }

  if (fs.existsSync(targetDir)) {
    if (!options.force) {
      console.error(`Software Planner is already installed at ${targetDir}`);
      console.error("Run again with --force to replace it.");
      process.exitCode = 1;
      return;
    }

    fs.rmSync(targetDir, { recursive: true, force: true });
  }

  fs.mkdirSync(targetRoot, { recursive: true });
  fs.mkdirSync(targetDir, { recursive: true });

  fs.copyFileSync(path.join(PACKAGE_ROOT, "SKILL.md"), path.join(targetDir, "SKILL.md"));
  copyDirectory(path.join(PACKAGE_ROOT, "templates"), path.join(targetDir, "templates"));
  copyDirectory(path.join(PACKAGE_ROOT, "references"), path.join(targetDir, "references"));

  console.log("Software Planner skill installed successfully.");
  console.log(`Location: ${targetDir}`);
  console.log("");
  console.log("Restart Codex if it was already open, then ask:");
  console.log('Use software-planner to plan a SaaS for jiu-jitsu academy management.');
}

try {
  install();
} catch (error) {
  console.error(`Install failed: ${error.message}`);
  process.exitCode = 1;
}
