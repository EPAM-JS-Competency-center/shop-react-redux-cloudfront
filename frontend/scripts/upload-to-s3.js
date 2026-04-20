const { execSync } = require("node:child_process");
const path = require("node:path");
const { loadCdkOutputs } = require("./loadCdkOutputs");

function run() {
  const { bucketName } = loadCdkOutputs();
  const distPath = path.resolve(__dirname, "../dist");
  const command = `aws s3 sync "${distPath}" "s3://${bucketName}" --delete`;

  console.log(`Uploading dist to s3://${bucketName} ...`);
  execSync(command, { stdio: "inherit" });
  console.log("Upload completed.");
}

run();
