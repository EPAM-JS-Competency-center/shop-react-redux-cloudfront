#!/usr/bin/env node
import * as cdk from "aws-cdk-lib";
import { FrontendInfraStack } from "../lib/frontend-infra-stack";

const app = new cdk.App();
new FrontendInfraStack(app, "FrontendInfraStack", {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION ?? "us-east-1",
  },
});
