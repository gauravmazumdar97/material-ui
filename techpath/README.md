# TechPath ? Angular 17 + AWS-ready Deployment

TechPath is a responsive Angular 17 experience that helps learners discover curated career roadmaps for in-demand tech roles. The UI combines Angular Material, Tailwind CSS, Lucide icons, and scroll-triggered animations to match a modern gradient aesthetic. The project ships with containerization, AWS deployment scripts, and production-ready configuration files.

## Highlights

- Modular Angular architecture with separated `core`, `features`, and `shared` layers
- Angular Material + Tailwind CSS styling, Lucide iconography, and AOS scroll animations
- Dynamic landing page with hero search, roadmap cards, and ?Why TechPath?? highlights
- Career comparison matrix, resources hub, and contact form with reactive validation
- SEO-friendly meta tags, favicon set, and Open Graph preview asset
- Dockerfile, `.dockerignore`, `nginx` config, and `buildspec.yml` for AWS pipelines
- Environment-specific configuration (`environment.ts`, `environment.prod.ts`)

## Project Structure

```
src/app
??? core/            # guards, interceptors, services, typed models
??? shared/          # reusable UI components & shared module
??? features/        # route-specific modules (home, compare, resources, etc.)
```

Key assets live under `src/assets/` including icons, Open Graph artwork, and mock career-path JSON data.

## Getting Started

```bash
npm install
npm start
```

Visit `http://localhost:4200` to explore the app during development. Tailwind JIT will rebuild styles automatically.

### Useful Scripts

| Script | Description |
| ------ | ----------- |
| `npm start` | Run the dev server with live reload |
| `npm run build` | Production build output to `dist/techpath/browser` |
| `npm test` | Execute Karma unit tests (ChromeHeadless) |

## Styling & Animations

- Tailwind configuration: `tailwind.config.js`
- Global SCSS (Material theming + Tailwind directives): `src/styles.scss`
- Scroll animations handled via [AOS](https://michalsnik.github.io/aos/); initialized in `app.component.ts`

## Environment Configuration

`src/environments/environment*.ts` expose:

```ts
export const environment = {
  production: false,
  apiBaseUrl: '',
  analytics: {
    enabled: false,
    trackingId: '',
  },
};
```

Populate `apiBaseUrl` and analytics IDs per environment. The production build swaps in `environment.prod.ts` automatically.

## Docker Build & Local Image Test

```bash
docker build -t techpath-app .
docker run -p 8080:80 techpath-app
```

The multi-stage Dockerfile builds the Angular app and serves it with NGINX. Configuration lives in `nginx.conf`.

## AWS Deployment Options

### 1. AWS Amplify (recommended)

1. Push the repository to GitHub / CodeCommit.
2. In Amplify Console, ?New App? ? ?Host web app?.
3. Connect the repo & branch; Amplify detects Angular automatically.
4. Replace the default build settings with the contents of `buildspec.yml` (or point Amplify to that file).
5. Deploy. Amplify handles SSL, hosting, and CI/CD.

### 2. Amazon S3 + CloudFront

1. Build locally or via CI: `npm run build -- --configuration production`.
2. Upload `dist/techpath/browser` to an S3 bucket configured for static website hosting (or origin for CloudFront).
3. In CloudFront, create a distribution pointing to the S3 bucket; enable gzip/Brotli compression and default root object `index.html`.
4. Invalidate `/index.html` after future deployments.

### 3. Amazon ECS / EC2 (Docker)

1. Build and push the Docker image to ECR.
2. Run via ECS Fargate or an EC2 instance using the provided NGINX configuration.
3. Ensure port 80 is exposed; front with an Application Load Balancer if needed.

## CI/CD with AWS CodeBuild / CodePipeline

- `buildspec.yml` installs dependencies, runs the production build, and publishes `dist/techpath/browser` as the artifact.
- Pair CodeBuild with CodePipeline to trigger on repository pushes and deploy to Amplify, S3, or ECS.

## Testing & Quality

- Unit tests: `npm test` (ChromeHeadless). Update Karma config if your CI requires a different launcher.
- Linting can be added via `ng lint` once ESLint is configured for the workspace.

## Further Customization

- Adjust theme colors or gradients in `tailwind.config.js`.
- Extend the `career.service.ts` to integrate a backend API.
- Add authentication flows by wiring services into `auth.guard.ts` / `auth.interceptor.ts`.

## License

MIT ? TechPath Contributors
