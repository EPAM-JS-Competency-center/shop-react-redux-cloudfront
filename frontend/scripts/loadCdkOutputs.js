const fs = require("node:fs");
const path = require("node:path");

function loadCdkOutputs() {
  const outputsPath = path.resolve(__dirname, "../cdk-outputs.json");

  if (!fs.existsSync(outputsPath)) {
    throw new Error(
      "cdk-outputs.json not found. Run `npm run cdk:deploy` before uploading assets or invalidating CloudFront.",
    );
  }

  const outputs = JSON.parse(fs.readFileSync(outputsPath, "utf8"));
  const stackName = process.env.CDK_STACK_NAME || Object.keys(outputs)[0];
  const stackOutputs = outputs[stackName];

  if (!stackOutputs) {
    throw new Error(
      `No outputs found for stack '${stackName}'. Check cdk-outputs.json or set CDK_STACK_NAME.`,
    );
  }

  const bucketName = stackOutputs.BucketName;
  const distributionId = stackOutputs.CloudFrontDistributionId;

  if (!bucketName) {
    throw new Error("BucketName output is missing in cdk-outputs.json.");
  }

  if (!distributionId) {
    throw new Error("CloudFrontDistributionId output is missing in cdk-outputs.json.");
  }

  return {
    outputsPath,
    stackName,
    bucketName,
    distributionId,
  };
}

module.exports = {
  loadCdkOutputs,
};
