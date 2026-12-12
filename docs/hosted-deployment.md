# Optional hosted deployment

[Back to the course](../README.md) · [Return to the local rehearsal](checkpoints.md#4-hosted-rehearsal)

The local rehearsal completes the required hosting checkpoint. Continue here if you want to try a live URL using **your own dedicated Cloudflare practice account**. You need permission to create a Worker, a D1 database, and a Cloudflare One Access policy. Check [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/) and [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/) before creating resources. Use made-up entries only.

Keep the app's public address disabled until an Access policy protects the entire Worker. Everyone allowed into this single-list exercise shares the same practice data. GitHub repository privacy does not protect a Worker.

## 1. Create a practice database

Use the terminal in the course folder. These commands sign in, list the Cloudflare accounts you can access, and create a database in the selected account. If you have more than one account, note the ID of the practice account in the output of `cf accounts list`.

```sh
npm exec -- cf auth login
npm exec -- cf accounts list
```

Set the account ID in the current terminal using the syntax for your shell. Replace the text between quotes with the practice account ID. Keep using this terminal for the rest of the deployment.

**macOS or Linux**

```sh
export CLOUDFLARE_ACCOUNT_ID='your-practice-account-id'
```

**Windows PowerShell**

```powershell
$env:CLOUDFLARE_ACCOUNT_ID = 'your-practice-account-id'
```

Create the database. If you already created it for this course, use the existing practice database UUID from the D1 dashboard rather than creating another.

```sh
npm exec -- cf d1 create --name activity-checklist-course
```

**Expected result:** The command returns the database information, including a `uuid`. Copy the database UUID for Step 2. It differs from the account ID. [Cloudflare account selection](https://developers.cloudflare.com/cf/get-started/#select-an-account) · [D1 setup](https://developers.cloudflare.com/d1/get-started/)

## 2. Deploy with the address disabled

The Worker name is `antigravity-activity-checklist` by default. Check your account's Worker list. If that name already belongs to another app, choose a new name in the hosted branch of [the configuration](../cloudflare.config.ts) before deploying.

These commands write the schema to the **hosted practice database**, build the course app, and deploy the Worker with its `workers.dev` and version URLs disabled. Replace the quoted database placeholder before copying the rest.

**macOS or Linux**

```sh
export CHECKLIST_D1_ID='your-practice-database-uuid'
unset CHECKLIST_ENABLE_PROTECTED_URL
npm exec -- cf d1 migrations apply "$CHECKLIST_D1_ID"
npm run build:hosted
npm exec -- cf deploy --mode hosted
```

**Windows PowerShell**

```powershell
$env:CHECKLIST_D1_ID = 'your-practice-database-uuid'
$env:CHECKLIST_ENABLE_PROTECTED_URL = ''
npm exec -- cf d1 migrations apply "$env:CHECKLIST_D1_ID"
npm run build:hosted
npm exec -- cf deploy --mode hosted
```

**Expected result:** The migration is applied or already current, the build completes, and the Worker appears in **Workers & Pages**. The disabled address at this step is expected.

## 3. Protect the Worker, then enable its address

1. In **Workers & Pages**, choose your practice Worker. Open **Access → Protect this Worker behind Access**. If your practice account needs a login method, Cloudflare supports [one-time PINs by email](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/).
2. Choose **All traffic**. Use an **Allow** policy that includes only your own account or the exact tester email addresses you intend to grant access. The Worker dialog offers account-level membership as one preset. For selected email addresses, edit the generated Access application policy in Cloudflare One and choose the **Emails** selector. Apply the policy and confirm the Worker shows protection. Leave the hosted address disabled until this is confirmed.
3. Enable the route with the redeploy command for your shell.

**macOS or Linux**

```sh
CHECKLIST_ENABLE_PROTECTED_URL=1 npm exec -- cf deploy --mode hosted
```

**Windows PowerShell**

```powershell
$env:CHECKLIST_ENABLE_PROTECTED_URL = '1'
npm exec -- cf deploy --mode hosted
$env:CHECKLIST_ENABLE_PROTECTED_URL = ''
```

**Expected result:** The deploy prints the `workers.dev` URL. If no URL appears, check that the practice account has a `workers.dev` subdomain set up. [Protect one Worker](https://developers.cloudflare.com/workers/configuration/cloudflare-access/#protect-one-worker) · [Access policy selectors](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/#cloudflare-access-selectors) · [workers.dev setup](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/)

## 4. Verify and close the practice

1. Open a new private browser window. Visit both the Worker URL and that URL with `/api/items` appended. Both must require Access sign-in or deny the request.
2. Sign in as the allowed tester. Check that the page says **Hosted**. Add a made-up item, tick it, and reload. If possible, sign in from another device and check that it sees the same item. The local rehearsal data should be separate.
3. Record the Worker version, practice database name, and test results. When you finish, disable the route by redeploying with the enable variable cleared. This removes the address from service while retaining the practice database. If the signed-out check allowed access, run this step immediately and correct the Access policy before trying again.

**macOS or Linux**

```sh
unset CHECKLIST_ENABLE_PROTECTED_URL
npm exec -- cf deploy --mode hosted
```

**Windows PowerShell**

```powershell
$env:CHECKLIST_ENABLE_PROTECTED_URL = ''
npm exec -- cf deploy --mode hosted
```

**Pass when** the clean session was blocked, the allowed account could save and reload, and the address is disabled again at the end of practice. If the app returns a storage error, check the account, D1 binding UUID, and migration result before changing the application. [Worker rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/) · [D1 recovery](https://developers.cloudflare.com/d1/reference/time-travel/)

[Back to the course](../README.md)
