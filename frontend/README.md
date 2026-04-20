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

## CDK Automated Deployment (Task 2.2)

The project now includes a dedicated CDK app in `infra/` that creates:

- S3 bucket configured for static website hosting
- CloudFront distribution for the website

### One-time setup

1. Install root dependencies:

```bash
npm install
```

2. Install CDK dependencies in `infra/`:

```bash
npm run infra:install
```

### Synthesize infrastructure

```bash
npm run cdk:synth
```

### Deploy infrastructure

```bash
npm run cdk:deploy
```

This command writes stack outputs to `cdk-outputs.json`.

### Build app, upload to S3, and invalidate CloudFront

```bash
npm run deploy:full
```

It performs:

1. `build` (Vite production bundle)
2. `cdk:deploy` (infrastructure deployment/update)
3. `app:upload` (sync `dist/` to S3)
4. `cloudfront:invalidate` (invalidate `/*`)

You can also run the steps separately:

```bash
npm run build
npm run app:upload
npm run cloudfront:invalidate
```

### Destroy infrastructure

```bash
npm run cdk:destroy
```

This removes the created S3 bucket and CloudFront distribution (bucket objects are auto-deleted first).

## Deployment Links (Task 2.3)

### CloudFront URL

https://d1vnqx5g8v8l61.cloudfront.net

### S3 Website URL

http://frontendinfrastack-appbucket20febf1c-wmckwhoaljwg.s3-website-us-east-1.amazonaws.com

## Connect Frontend To Backend Lambda

The frontend reads API base URL from `VITE_API_BASE_URL`.

1. Deploy backend stack and get API URL output:

```bash
cd ../backend
npm install
npm run build
npx cdk deploy
```

2. In `frontend`, create `.env` from `.env.example` and set:

```bash
VITE_API_BASE_URL=<ProductsApiUrl from backend stack output>
```

3. Rebuild and deploy frontend:

```bash
npm run deploy:full
```

The products page calls:

- `GET {VITE_API_BASE_URL}/product/available`
- `GET {VITE_API_BASE_URL}/product/{id}`
