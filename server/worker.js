import { handleApi } from "./api.js";
import { createD1Store } from "./d1-store.js";

export default {
  fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api" || pathname.startsWith("/api/")) {
      return handleApi(request, createD1Store(env.DB));
    }

    return new Response("Not found", { status: 404 });
  },
};
