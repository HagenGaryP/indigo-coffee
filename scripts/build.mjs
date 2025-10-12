import { build } from "esbuild";
import babel from "esbuild-plugin-babel";
import "dotenv/config";

const mode = process.env.NODE_ENV || "development";
const isProd = mode === "production";

await build({
  entryPoints: ["src/index.js"],
  outdir: "public/assets",
  bundle: true,
  format: "esm",
  sourcemap: !isProd,
  entryNames: "[name]",
  minify: isProd,
  define: {
    "process.env.NODE_ENV": JSON.stringify(mode),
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
