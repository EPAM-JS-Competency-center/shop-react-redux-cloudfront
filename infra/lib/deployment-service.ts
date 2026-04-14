import {
  aws_s3,
  aws_cloudfront,
  aws_cloudfront_origins,
  aws_s3_deployment,
  RemovalPolicy,
  CfnOutput,
} from "aws-cdk-lib";
import { Construct } from "constructs";

export class DeploymentService extends Construct {
  constructor(scope: Construct, id: string) {
    super(scope, id);

    // S3
    const bucket = new aws_s3.Bucket(this, "AppBucket", {
      blockPublicAccess: aws_s3.BlockPublicAccess.BLOCK_ALL,
      removalPolicy: RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    });

    // CloudFront
    const distribution = new aws_cloudfront.Distribution(this, "CDN", {
      defaultBehavior: {
        origin:
          aws_cloudfront_origins.S3BucketOrigin.withOriginAccessControl(bucket),
        viewerProtocolPolicy:
          aws_cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
      },
      defaultRootObject: "index.html",
      errorResponses: [
        {
          httpStatus: 404,
          responseHttpStatus: 200,
          responsePagePath: "/index.html",
        },
      ],
    });

    // Upload files
    new aws_s3_deployment.BucketDeployment(this, "DeployApp", {
      sources: [aws_s3_deployment.Source.asset("../dist")],
      destinationBucket: bucket,
      distribution,
      distributionPaths: ["/*"],
    });

    new CfnOutput(this, "CloudFrontURL", {
      value: distribution.domainName,
      description : "The distribution URL",
      exportName : "CloudFrontURL"
    });

    new CfnOutput(this, "S3WebsiteURL", {
      description : "The S3 Bucket URL",
      value: bucket.bucketWebsiteUrl,
      exportName : "S3WebsiteURL"
    });
  }
}
