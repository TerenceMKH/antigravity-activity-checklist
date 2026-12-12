# Antigravity activity checklist

Build one web app in four steps. A user adds an activity task and checks it off. The same page makes it easy to see what changes when you move from browser storage to an API, then a database and hosting. Start with synthetic items such as `Prepare 10 name tags`.

## Start here

Sign in to GitHub with an account that has access to this private course repository. If you use the GitHub CLI, clone it into your workspace:

```sh
gh repo clone TerenceMKH/antigravity-activity-checklist
cd antigravity-activity-checklist
```

Open this folder as a **Local** project in Antigravity. Use **Request Review** for the first exercise. Ask the agent to explain the selected checkpoint, name the files a proposed change would touch, and wait for you to review its plan. Start at checkpoint 1 and commit one working change at a time. [Antigravity quickstart](https://antigravity.google/docs/getting-started/) · [GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow)

For the whole course, use a recent Node.js 24 LTS release (24.22.0 or later in the 24.x line) and npm. The first two checkpoints use Node's built-in modules and run before dependency installation. Open a terminal in this folder. Install the locked development dependencies before checkpoint 3:

```sh
npm ci
```

## Four runnable checkpoints

| Checkpoint | Run in this folder | Open | Where a new item goes |
| --- | --- | --- | --- |
| 1. Browser-only | `npm run checkpoint:browser` | [Port 4318](http://127.0.0.1:4318/) | `localStorage` in this browser profile and origin |
| 2. Mock API | `npm run checkpoint:mock` | [Port 4319](http://127.0.0.1:4319/) | In memory in the local server, shared by browser profiles while the server runs |
| 3. Local D1 | `npm run checkpoint:d1` | [Port 4320](http://127.0.0.1:4320/) | The local D1 database, kept after a server restart |
| 4. Hosted rehearsal | `npm run checkpoint:hosted` | [Port 4321](http://127.0.0.1:4321/) | A second local D1 database used to rehearse the hosted build |

Leave the terminal running while you use the page. Press `Ctrl+C` in that terminal when you finish. Use the printed address consistently because browser storage is scoped to the origin. Checkpoints 3 and 4 apply pending migrations to their respective local databases before opening a port. They use the same Worker and Vite build configuration as the deployment below. Local development state is ignored by Git. If a port is busy, stop the server only if you recognize it as your own previous course process. If the database cannot load, read the migration output first. [D1 local development](https://developers.cloudflare.com/d1/best-practices/local-development/)

| Try this | Expected result |
| --- | --- |
| Add an item in checkpoint 1, reload, then open a fresh browser profile | Reload keeps the item. The fresh profile begins with an empty list. |
| Use Network in checkpoint 2 while adding and toggling an item | `POST /api/items` returns `201`. `PATCH /api/items/:id` returns `200`. Restart the mock server to get the original fixture again. |
| Add an item in checkpoint 3, restart the server and load the page again | The item remains. The request goes through the Worker to D1. Look at `migrations/0001_items.sql` to see its table. |
| Open checkpoint 4 after creating a distinctive item in checkpoint 3 | The item does not appear in checkpoint 4. Add a different item and confirm that the rehearsal database survives restart as well. |

## Read the code in this order

1. `index.html`, `src/style.css` and `src/app.js` give you the form, list and behavior. In checkpoint 1, `src/browser-store.js` saves the list on the device.
2. `src/api-store.js` replaces direct storage calls with HTTP. `server/local.js` serves the first two checkpoints. The mock uses `server/mock-store.js` so you can inspect requests before learning SQL.
3. `server/worker.js` sends API requests to `server/api.js`, the same handler used by the mock. `server/d1-store.js` translates its store operations into parameterized SQL. Migrations create the expected schema.
4. `cloudflare.config.ts` selects local, rehearsal or hosted resources. The app uses plain JavaScript. Vite and the Cloudflare CLI package the assets and run the Worker for the D1 checkpoints.

| API request | Result |
| --- | --- |
| `GET /api/items` | `200` and the list, in ID order |
| `POST /api/items` with `{"title":"Prepare 10 name tags"}` | `201` and the new item |
| `PATCH /api/items/1` with `{"done":true}` | `200` and the changed item, or `404` for a missing item |

Write requests must have the app's own `Origin` and an `application/json` body. Expected failures return `400` for invalid input, `403` for a different origin, `413` for an oversized body and `415` for a different media type. These validation failures leave the saved items alone. This class demo uses one shared list. Individual lists would need ownership and authorization on the server.

## Verify a change

Run `npm test` to exercise the API contract with the mock store. Then use the project skill at [.agents/skills/checklist-smoke-test/SKILL.md](.agents/skills/checklist-smoke-test/SKILL.md) for the selected checkpoint. You can also follow its steps directly. Use Chrome DevTools or an isolated browser profile to check Network, block the API temporarily, and try a narrow screen. Record the checkpoint, test, actual result and any step skipped.

Try this request in Antigravity.

> Use the checklist-smoke-test skill on the mock API checkpoint. Read the README, use only local practice data, and record what happens when you add an item, send invalid input, toggle an item and reload. Report any check you could not run.

## Deploy checkpoint 4 to a protected practice Worker

Complete the local rehearsal first. These steps use your Cloudflare account and create a hosted practice database and Worker. Use synthetic data and check the selected account and billing before creating resources. The first deployment has its public `workers.dev` address and version URLs disabled. Enable the address only after configuring Worker-level Cloudflare Access for the named testers. A private GitHub repository does not protect a deployed app.

1. Sign in to Cloudflare and create a dedicated practice D1 database. Choose a Worker name in `cloudflare.config.ts` if the default is already used in your account. Verify the database UUID and the Worker name before applying any commands. [Cloudflare CLI setup](https://developers.cloudflare.com/cf/get-started/) · [D1 setup](https://developers.cloudflare.com/d1/get-started/)

   ```sh
   npm exec -- cf login
   npm exec -- cf d1 create activity-checklist-course
   ```

2. Set `CHECKLIST_D1_ID` to the new UUID in the practice terminal. Apply the SQL migration to that hosted database and build the Worker. With the enable variable unset, the first deployment has its hosted URL disabled. These commands are for a POSIX shell.

   ```sh
   export CHECKLIST_D1_ID='<new-practice-database-uuid>'
   unset CHECKLIST_ENABLE_PROTECTED_URL
   npm exec -- cf d1 migrations apply "$CHECKLIST_D1_ID"
   npm run build:hosted
   npm exec -- cf deploy --mode hosted
   ```

3. In **Workers & Pages → your practice Worker → Access**, enable Worker-level protection and allow only the intended test identities. Then enable the `workers.dev` URL by setting the opt-in variable for the next deployment. Keep preview URLs disabled. [Worker-level Cloudflare Access](https://developers.cloudflare.com/workers/configuration/cloudflare-access/)

   ```sh
   CHECKLIST_ENABLE_PROTECTED_URL=1 npm exec -- cf deploy --mode hosted
   ```

4. Open the hosted URL in a signed-out browser and verify the page **and** `/api/items` require access. Sign in as a tester and verify add, toggle and reload, then open a second device and check the item appears. Record the source commit, Worker version, practice database and test results. If the signed-out check fails, redeploy with `CHECKLIST_ENABLE_PROTECTED_URL` unset, then fix the access policy before re-enabling the URL. Roll back a Worker version separately from restoring its database. [Worker rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/) · [D1 recovery](https://developers.cloudflare.com/d1/reference/time-travel/)

## Practise GitHub Flow

In your clone, create a branch for your first change, run the relevant checkpoint and review the diff before committing. Ask your instructor where to push your practice branch. The upstream repository requires write permission to push. [GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow)
