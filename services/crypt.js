const { spawn } = require("child_process");
const path = require("path");
const { app } = require("electron");

async function processFile(data) {
  return new Promise((resolve) => {
    const exePath = app.isPackaged
      ? path.join(process.resourcesPath, "c_engine", "ByteLock.exe")
      : path.join(__dirname, "..", "c_engine", "ByteLock.exe");

    console.log("Launching:", exePath);

    // Build output filename
    let outputPath;

    if (data.mode === "encrypt") {
      outputPath = data.input + ".locked";
    } else {
      if (data.input.endsWith(".locked")) {
        outputPath = data.input.slice(0, -7);
      } else {
        outputPath = data.input + ".decrypted";
      }
    }

    const engine = spawn(exePath, [data.input, outputPath, data.password]);

    engine.stdout.on("data", (chunk) => {
      console.log(chunk.toString());
    });

    engine.stderr.on("data", (chunk) => {
      console.error(chunk.toString());
    });

    engine.on("error", (err) => {
      console.error(err);

      resolve({
        success: false,
        output: null,
        message: err.message,
      });
    });

    engine.on("close", (code) => {
      resolve({
        success: code === 0,
        output: outputPath,
        message: code === 0 ? "Completed." : "Encryption failed.",
      });
    });
  });
}

module.exports = {
  processFile,
};
