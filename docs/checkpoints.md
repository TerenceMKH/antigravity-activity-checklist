# Work through the checklist

[Start here](../README.md) · [Optional hosted deployment](hosted-deployment.md)

Run all commands from the course folder that contains `package.json`. Open the current step's URL in a browser on the same computer. Leave the terminal running while you use the app. Press **Ctrl+C** in that terminal to stop it before changing checkpoint or testing a restart. Use the same URL and browser profile when testing a reload.

## 1. Browser-only

You may already have this running from the README.

```sh
npm run checkpoint:browser
```

1. Open [port 4318](http://127.0.0.1:4318/) and check the page says **Browser-only**.
2. In **New item**, enter `Prepare 10 name tags` and select **Add item**. Tick the item's checkbox, then reload the page.
3. Open the same URL in a private window or a separate browser profile.

**Pass when** the item and its tick survive a reload in the original window. A fresh profile starts with no items. When you return to the original window, the item is still there.

**Why it happens.** [The page](../index.html) draws the form, [the app script](../src/app.js) handles the action, and [browser storage](../src/browser-store.js) saves it for that profile and address. The local server only delivers the page files in this step.

Press **Ctrl+C**, then continue to [Mock API](#2-mock-api).

## 2. Mock API

```sh
npm run checkpoint:mock
```

1. Open [port 4319](http://127.0.0.1:4319/). **Mock API** starts with **Check the room booking**.
2. Open your browser's developer tools from its menu and select **Network**. Leave it open while adding `Print mock agenda` and ticking that item. Select each request in the list and open **Headers** to see the request method and status code.
3. Reload once. Then stop the mock server with **Ctrl+C**, run the same start command, and reload again.

**Pass when** the **POST** request to `/api/items` shows **201**, and the **PATCH** request for the tick shows **200**. An ordinary reload keeps the new item. After a restart, the initial room-booking item returns on its own.

**Why it happens.** The [browser API client](../src/api-store.js) sends HTTP requests to [the API handler](../server/api.js). The [mock store](../server/mock-store.js) holds the shared list in the running program's memory. A restart creates a fresh program and a fresh list.

Press **Ctrl+C**, then continue to [Local D1](#3-local-d1).

## 3. Local D1

Run `npm ci` once before the first D1 step. It downloads the exact dependencies from the lockfile. The next command applies the table migration to a local database and starts the Worker. If the migration asks whether to continue, check the command shows `--local`, then confirm.

```sh
npm ci
npm run checkpoint:d1
```

1. Open [port 4320](http://127.0.0.1:4320/) and check the page says **Local D1**.
2. Add `D1 - check the projector` and tick it. Open the same URL in a separate browser profile.
3. Stop the local server, run `npm run checkpoint:d1` again, and reload.

**Pass when** both profiles see the item and the tick. The item is still there after the server restart. The migration may report no pending changes on the second run.

**Why it happens.** A [migration file](../migrations/0001_items.sql) creates the table. The [D1 store](../server/d1-store.js) uses SQL to write and read its rows. The local database stores data separately from the running server process.

Keep the D1 item as a marker. Press **Ctrl+C**, then continue to [Hosted rehearsal](#4-hosted-rehearsal).

## 4. Hosted rehearsal

The rehearsal uses a second local database. It needs the dependencies from Step 3 and runs on your own computer.

```sh
npm run checkpoint:hosted
```

1. Open [port 4321](http://127.0.0.1:4321/) and check the page says **Hosted rehearsal**.
2. Look for `D1 - check the projector`. Add a different item, `Rehearsal - pack the signs`.
3. Restart with the same command and reload. Afterwards you can reopen Step 3 and compare the two lists.

**Pass when** the rehearsal keeps its own item after a restart and the D1 marker is absent from the rehearsal list. Step 3 still has its own marker.

**Why it happens.** The [Cloudflare configuration](../cloudflare.config.ts) selects a Worker mode and a database binding. The rehearsal runs the same checklist code with a separate practice database. A live deployment would use a hosted database and its own access rules. The [deployment guide](hosted-deployment.md) is optional.

Press **Ctrl+C**, then [make your own change](#finish-with-antigravity).

## Finish with Antigravity

1. Install the [Antigravity App](https://antigravity.google/download) and sign in if needed. Open the cloned folder using **New Project → Add Folder → Create**. Select **Local mode** when prompted and start with **Request Review**. Select only the clone as the working folder. [Antigravity quickstart](https://antigravity.google/docs/getting-started/) · [Agent permissions](https://antigravity.google/docs/permissions/)
2. Create a local practice branch. If you cloned the repo, run the final command below only. If you used a ZIP, install [Git](https://git-scm.com/downloads) and run all four commands in the extracted course folder. The first three commands create a local history and save the starting files. If Git asks for an identity, [set your Git name](https://docs.github.com/en/get-started/git-basics/setting-your-username-in-git) and [commit email](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address), then retry the commit.

   ```sh
   git init -b main
   git add .
   git commit -m "Save course starting point"
   git switch -c practice/clear-empty-list
   ```

3. Paste this prompt. Approve the plan after checking that it only changes the intended empty-state message.

   > Plan a one-line change in `src/app.js`. When the list is empty, show “Add your first preparation task.” Keep how items load and save the same. Name the file and what I should check. Wait for my approval before editing.

4. Open the browser-only checkpoint in a **fresh private window** so that it starts empty. Confirm the new message appears. Add an item and reload to check that the list still works.
5. Ask Antigravity to use the project skill, or run its checklist manually. Compare the output with what you see. [Smoke-test Skill](../.agents/skills/checklist-smoke-test/SKILL.md)

   > Use the checklist-smoke-test skill on the running browser-only checkpoint. Check the new empty-state message first, then verify adding an item, rejecting spaces, ticking an item and reloading. Use local practice data. Report expected results, observed results and any check you could not run.

6. Review your diff and run the automated API checks. Save the change locally when you are happy with it.

   ```sh
   git diff -- src/app.js
   npm test
   git add src/app.js
   git commit -m "Clarify the empty checklist message"
   ```

**You have finished when** you can show the changed message in an empty list, complete the add and reload checks, and explain where items live in each of the four checkpoints. Your local branch is enough to complete the exercise. If Git reports missing author details, set your [Git name](https://docs.github.com/en/get-started/git-basics/setting-your-username-in-git) and [commit email](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address) and rerun the commit.

<details>
<summary>Compare your explanation</summary>

Browser-only saves to localStorage on the device. Mock API sends an HTTP request and saves in server memory. Local D1 sends the request to a Worker and saves in a local database. Hosted rehearsal uses the same Worker code and a different local database, so the two sets of items stay separate.

</details>

## Troubleshooting

| What you see | What to do |
| --- | --- |
| GitHub shows 404 or clone says repository not found | Open the [current public course](https://github.com/TerenceMKH/antigravity-activity-checklist) from your browser. Use **Code → Download ZIP** or copy the HTTPS clone command from [Get the course](get-the-course.md). |
| `npm` is missing or `node --version` is outside the supported 24.x range | Install the course's Node.js version, close and reopen the terminal, then check both versions again. On Windows, use `npm.cmd` in place of `npm` if PowerShell blocks `npm.ps1`. |
| `package.json` cannot be found | Open a terminal in the cloned course folder. It should contain the README and `package.json`. |
| The browser says it cannot connect | Leave the start command running and open the exact address printed in that terminal. The addresses in this guide are for the same computer as the terminal. |
| The port is already in use | Stop an earlier course process only if you recognize it in your own terminal. If a different program owns the port, set it aside and free the port before restarting the lesson. |
| Step 3 or 4 says `cf` is missing | Run `npm ci` from the course folder and rerun the checkpoint. Use the locked CLI through the npm script. |
| Step 3 or 4 shows an empty list | Check the heading and port first. Local D1 and Hosted rehearsal use different databases by design. |
| Step 3 or 4 says storage could not be loaded | Stop the server. Read the migration output above the server address, then rerun that checkpoint's command. Keep the migration's `--local` flag. |
| A branch named `practice/clear-empty-list` already exists | Run `git status`. Continue on your existing exercise branch if it contains your work, or use a fresh name such as `practice/clear-empty-list-2`. |

When an error remains, give Antigravity the checkpoint, command, expected result and the first error line. Ask for one local diagnostic step before authorizing any file changes. Omit tokens, account details and real data.

[Back to the course start](../README.md)
