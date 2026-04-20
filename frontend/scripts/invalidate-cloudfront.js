const { execSync } = require("node:child_process");
const { loadCdkOutputs } = require("./loadCdkOutputs");

function run() {
  const { distributionId } = loadCdkOutputs();
  const command = `aws cloudfront create-invalidation --distribution-id ${distributionId} --paths "/*"`;

  console.log(`Creating CloudFront invalidation for distribution ${distributionId} ...`);
  execSync(command, { stdio: "inherit" });
  console.log("Invalidation request submitted.");
}

run();
