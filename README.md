# IELTS Studio

Use Node.js 26 (see .nvmrc). Run commands from the repository root.
The root scripts prefer a local .node-runtime/bin installation when present.
On a fresh checkout use `nvm install && nvm use` or provide Node 26 on PATH.
Client and server have independent package.json, package-lock.json and node_modules.
For direct commands in either folder, activate Node 26 in your shell first.
On this Mac you can run `export PATH="$PWD/.node-runtime/bin:$PATH"` from the root.

- `npm run setup` builds the local shared package and installs its archive in both applications without changing their lockfiles. No GitHub token is required.
- `npm run dev` starts Vite and NestJS. Open the Vite URL printed in the terminal.
- `npm test` type-checks tests and validates the data and API.
- `npm run build && npm start` builds both packages and serves the application on http://127.0.0.1:3000.

The React client uses hash routing and same-origin requests. Vite proxies /api to the local Nest server in development. Set PORT in the shell to change the server port. HOST defaults to 127.0.0.1. The development proxy expects the backend to be reachable via loopback.

## Speaking

The API serves public study materials without accounts. Shared types and target bands come from @sergo366/shared.

- GET /api/speaking returns topics and cards.
- GET /api/speaking/grammar/{vocabularyKey} returns patterns, bands and examples.
- GET /api/speaking/vocabulary/{vocabularyKey} returns expressions and bands.

Use vocabularyKey from the catalog including its group prefix. Parts 2 and 3 share cards. Edit JSON under server/data and restart the server after changing the catalog or grammar patterns. Keep server/data and client/dist alongside the compiled server in the same directory layout.

The API limits each IP to 180 requests per minute in process memory. HTTPS and HSTS are left to the deployment edge. Before deploying behind a reverse proxy, configure rate limiting at the edge or explicitly configure trusted proxy addresses. By default the server uses the direct peer IP.

## Shared releases

Run `npm run setup` again after editing shared/src. Both applications use a packed copy, never a symlink.
To release, bump the version in shared with `npm version patch --no-git-tag-version` (or minor/major).
Commit shared/package.json, shared/package-lock.json and the source changes together.
Pushing the manifest to main runs .github/workflows/publish-shared.yml with the repository GITHUB_TOKEN.
Use workflow_dispatch on main to retry an unpublished version. Published versions are immutable.

For independent builds, include the application folder's .npmrc and set NODE_AUTH_TOKEN
as a build secret with read:packages access to @sergo366/shared. Run `npm ci && npm run build`
inside client or server after the required version is published. Never put this token in a VITE_ variable.
From the root, `npm run setup:registry` performs both installs from the registry.
To adopt a release, run `npm install --save-exact @sergo366/shared@VERSION` in each
application that needs it and commit its package.json and package-lock.json.
