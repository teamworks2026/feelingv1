import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isUserPage = repository?.toLowerCase().endsWith(".github.io");
const githubBase = process.env.GITHUB_ACTIONS === "true" && repository
  ? isUserPage ? "/" : `/${repository}/`
  : "./";

export default defineConfig({
  root: "github",
  base: githubBase,
  publicDir: "../public",
  plugins: [react()],
  build: {
    outDir: "../github-pages",
    emptyOutDir: true,
  },
});
