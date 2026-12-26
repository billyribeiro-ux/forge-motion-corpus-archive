import { defineConfig } from "vite-plus";
import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";

export default defineConfig({
  plugins: [
    sveltekit({
      adapter: adapter(),
      prerender: {
        crawl: false,
        entries: ["/", "/audit/", "/svelte/", "/threlte/", "/layercake/"],
      },
    }),
  ],
});
