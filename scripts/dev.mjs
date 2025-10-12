import { context } from "esbuild";
import babel from "esbuild-plugin-babel";
import "dotenv/config";

const ctx = await context({
  entryPoints: ["src/index.js"],
  outdir: "public/assets",
  bundle: true,
  format: "esm",
  sourcemap: true,
  minify: false,
  entryNames: "[name]",
  define: {
    "process.env.NODE_ENV": '"development"',
    "process.env.FORMSPREE_ACTION": JSON.stringify(
      process.env.FORMSPREE_ACTION || ""
    ),
  },
  plugins: [
    babel({
      filter: /\.[jt]sx?$/,
    }),
  ],
  loader: {
    ".css": "css",
    ".png": "file",
    ".jpg": "file",
    ".jpeg": "file",
    ".webp": "file",
    ".svg": "file",
  },
  assetNames: "assets/[name]-[hash]",
  publicPath: '/assets',
});

await ctx.watch();

const server = await ctx.serve({
  servedir: "public",
  port: 5173,
});

console.log(`dev server running on http://localhost:${server.port}`);
