# Antigravity activity checklist

Start with a checklist that remembers items in one browser. Follow the same item through an HTTP API, a database, and a rehearsal of a hosted app. Then make and verify one small change with Antigravity.

## Start here

1. On the [public course repository](https://github.com/TerenceMKH/antigravity-activity-checklist), select **Code → Download ZIP** and extract it. You can download it while signed out. For Git clone or optional account setup, see [Get the course from GitHub](docs/get-the-course.md).
2. Install [Node.js 24 LTS](https://nodejs.org/en/download), version 24.22.0 or later in the 24.x line. Open Terminal on macOS or Linux, or PowerShell on Windows, in the course folder containing `README.md` and `package.json`.
3. Run these commands. Node should print a supported 24.x version, and npm should print a version number.

   ```sh
   node --version
   npm --version
   ```

4. Start the first checkpoint from the course folder. Leave that terminal open, then open [the checklist on port 4318](http://127.0.0.1:4318/) in your browser. You should see **Browser-only** and an empty list in a fresh browser profile.

   ```sh
   npm run checkpoint:browser
   ```

## Follow the course

| Step | You will prove |
| --- | --- |
| [1. Browser-only](docs/checkpoints.md#1-browser-only) | Reloading keeps your item in the same browser profile. |
| [2. Mock API](docs/checkpoints.md#2-mock-api) | The browser sends an HTTP request and the mock loses new items on restart. |
| [3. Local D1](docs/checkpoints.md#3-local-d1) | A database keeps the item after the server restarts. |
| [4. Hosted rehearsal](docs/checkpoints.md#4-hosted-rehearsal) | The hosted rehearsal uses its own local database and the Worker builds for hosting. |
| [Finish with Antigravity](docs/checkpoints.md#finish-with-antigravity) | You make one scoped change on a local Git branch and check it yourself. |

Each step has an expected result, a short explanation, and a [troubleshooting route](docs/checkpoints.md#troubleshooting). Use made-up checklist items throughout. Start the first two steps before installing dependencies. Step 3 shows when to run `npm ci`.

You can finish all required exercises on your own computer. The [optional hosted deployment](docs/hosted-deployment.md) uses a dedicated Cloudflare practice account and has its own access checks.
