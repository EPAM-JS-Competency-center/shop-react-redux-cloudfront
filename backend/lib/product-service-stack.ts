import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";

import * as lambda from "aws-cdk-lib/aws-lambda";
import * as apigateway from "aws-cdk-lib/aws-apigateway";

export class ProductServiceStack extends cdk.Stack {
  constructor(scope: Construct, id: string) {
    super(scope, id);

    const getProductsList = new lambda.Function(this, "GetProductsList", {
      runtime: lambda.Runtime.NODEJS_20_X,
      handler: "handlers/getProductsList.handler",
      code: lambda.Code.fromAsset("lambda"),
    });

    const getProductsById = new lambda.Function(this, "GetProductsById", {
      runtime: lambda.Runtime.NODEJS_20_X,
      handler: "handlers/getProductsById.handler",
      code: lambda.Code.fromAsset("lambda"),
    });

    const api = new apigateway.RestApi(this, "ProductsApi", {
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: ["GET", "OPTIONS"],
        allowHeaders: ["Content-Type", "Authorization"],
      },
    });

    const product = api.root.addResource("product");
    const available = product.addResource("available");

    available.addMethod(
      "GET",
      new apigateway.LambdaIntegration(getProductsList),
    );

    const singleProduct = product.addResource("{productId}");

    singleProduct.addMethod(
      "GET",
      new apigateway.LambdaIntegration(getProductsById),
    );

    // Backward-compatible routes in case any client still uses /products/*.
    const products = api.root.addResource("products");
    products.addMethod(
      "GET",
      new apigateway.LambdaIntegration(getProductsList),
    );
    products
      .addResource("{productId}")
      .addMethod("GET", new apigateway.LambdaIntegration(getProductsById));

    new cdk.CfnOutput(this, "ProductsApiUrl", {
      value: api.url,
    });
  }
}
