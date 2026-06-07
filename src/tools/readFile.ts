const fs = require("fs");

function readFile(path: string): string {
  try {
    return fs.readFileSync(path, "utf8");
  } catch {
    return "Could not read file.";
  }
}

module.exports = {
  readFile,
};