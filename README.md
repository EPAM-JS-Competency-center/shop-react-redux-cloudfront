# React-shop-cloudfront

This is frontend starter project for nodejs-aws mentoring program. It uses the following technologies:

- [Vite](https://vitejs.dev/) as a project bundler
- [React](https://beta.reactjs.org/) as a frontend framework
- [React-router-dom](https://reactrouterdotcom.fly.dev/) as a routing library
- [MUI](https://mui.com/) as a UI framework
- [React-query](https://react-query-v3.tanstack.com/) as a data fetching library
- [Formik](https://formik.org/) as a form library
- [Yup](https://github.com/jquense/yup) as a validation schema
- [Serverless](https://serverless.com/) as a serverless framework
- [Vitest](https://vitest.dev/) as a test runner
- [MSW](https://mswjs.io/) as an API mocking library
- [Eslint](https://eslint.org/) as a code linting tool
- [Prettier](https://prettier.io/) as a code formatting tool
- [TypeScript](https://www.typescriptlang.org/) as a type checking tool

## Available Scripts

### `start`

Starts the project in dev mode with mocked API on local environment.

### `build`

Builds the project for production in `dist` folder.

### `preview`

Starts the project in production mode on local environment.

### `test`, `test:ui`, `test:coverage`

Runs tests in console, in browser or with coverage.

### `lint`, `prettier`

Runs linting and formatting for all files in `src` folder.

### `client:deploy`, `client:deploy:nc`

Deploy the project build from `dist` folder to configured in `serverless.yml` AWS S3 bucket with or without confirmation.

### `client:build:deploy`, `client:build:deploy:nc`

Combination of `build` and `client:deploy` commands with or without confirmation.

### `cloudfront:setup`

Deploy configured in `serverless.yml` stack via CloudFormation.

### `cloudfront:domainInfo`

Display cloudfront domain information in console.

### `cloudfront:invalidateCache`

Invalidate cloudfront cache.

### `cloudfront:build:deploy`, `cloudfront:build:deploy:nc`

Combination of `client:build:deploy` and `cloudfront:invalidateCache` commands with or without confirmation.

### `cloudfront:update:build:deploy`, `cloudfront:update:build:deploy:nc`

Combination of `cloudfront:setup` and `cloudfront:build:deploy` commands with or without confirmation.

### `serverless:remove`

Remove an entire stack configured in `serverless.yml` via CloudFormation.


# TASK 2 - SPA Deployment Assignment

## Task 2.1: Manual Deployment
### S3 Bucket:
App is deployed and accessible via the S3 website URL:
- **S3 Website URL**:  
  [http://my-shop-manual.s3-website-us-east-1.amazonaws.com/](http://my-shop-manual.s3-website-us-east-1.amazonaws.com/)

### CloudFront Distribution:
App is distributed globally via CloudFront (manually configured):
- **CloudFront URL**:  
  [https://d86m02ymanfm9.cloudfront.net/](https://d86m02ymanfm9.cloudfront.net/)

---

## Task 2.2: Automated Deployment (Via AWS CDK)
### Deployment Summary:
The app was automatically deployed to AWS via CDK:
- **S3 Bucket**: Created automatically via AWS CDK and populated with app files.
- **CloudFront Distribution**: Configured to distribute the app globally with cache invalidation.

### Deployment URL:
App deployed via CloudFront using AWS CDK automation:
- **CDK Deployment CloudFront URL**:  
  [https://d2misp4o9rqxi6.cloudfront.net/](https://d2misp4o9rqxi6.cloudfront.net/)

### Automation Scripts:
The following npm scripts were created and work seamlessly:
1. **Build the Frontend App**:
   ```bash
   npm run build