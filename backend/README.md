# Welcome to your CDK TypeScript project

This is a blank project for CDK development with TypeScript.

The `cdk.json` file tells the CDK Toolkit how to execute your app.

## Useful commands

* `npm run build`   compile typescript to js
* `npm run bundle`  bundle lambda handlers with custom esbuild config
* `npm run watch`   watch for changes and compile
* `npm run test`    perform the jest unit tests
* `npx cdk deploy`  deploy this stack to your default AWS account/region
* `npx cdk diff`    compare deployed stack with current state
* `npx cdk synth`   emits the synthesized CloudFormation template

## Task 3 Artifacts

- Swagger/OpenAPI documentation: `swagger/product-service.yaml`
- Unit tests for handlers:
	- `test/getProductsList.test.ts`
	- `test/getProductsById.test.ts`

### Product Service API

- `GET /product/available`
- `GET /product/{productId}`
