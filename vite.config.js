import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

const checkpoints = {
  "course-d1": "d1",
  "hosted-rehearsal": "rehearsal",
  hosted: "hosted",
};

export default defineConfig(({ mode }) => ({
  plugins: [
    cloudflare(),
    {
      name: "checklist-checkpoint",
      transformIndexHtml(html) {
        const checkpoint = checkpoints[mode] ?? "d1";
        return html.replace('data-checkpoint="api"', 'data-checkpoint="' + checkpoint + '"');
      },
    },
  ],
}));
