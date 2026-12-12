import { bindings, defineConfig } from "cf/config";

// Fixed emulator IDs match the two local migration commands in package.json.
const localDatabase = { name: "checklist-local", id: "00000000-0000-4000-8000-000000000001" };
const rehearsalDatabase = { name: "checklist-hosted-rehearsal", id: "00000000-0000-4000-8000-000000000002" };

export default defineConfig(({ mode }) => {
  const hosted = mode === "hosted";
  const dbId = hosted ? process.env.CHECKLIST_D1_ID : undefined;

  if (hosted && !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(dbId ?? "")) {
    throw new Error("Set CHECKLIST_D1_ID to the dedicated course database UUID for hosted mode.");
  }

  const database = mode === "hosted-rehearsal" ? rehearsalDatabase : localDatabase;
  return {
    worker: {
      name: hosted ? "antigravity-activity-checklist" : database.name,
      entrypoint: "./server/worker.js",
      compatibilityDate: "2026-12-12",
      assets: { runWorkerFirst: ["/api", "/api/*"] },
      // First deploy with its public URL off, then configure Worker-level Access.
      workersDev: hosted && process.env.CHECKLIST_ENABLE_PROTECTED_URL === "1",
      previewUrls: false,
      env: {
        DB: bindings.d1(hosted ? { id: dbId } : database),
      },
    },
  };
});
