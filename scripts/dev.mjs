import { context } from 'esbuild';
import babel from 'esbuild-plugin-babel';

const ctx = await context({
  entryPoints: ['src/index.js'],
  outdir: 'public/assets',
  bundle: true,
  format: 'esm',
  sourcemap: true,
  minify: false,
  entryNames: '[name]',
  define: { 'process.env.NODE_ENV': '"development"' },
  plugins: [
    babel({
      filter: /\.[jt]sx?$/,
    }),
  ],
  loader: { '.css': 'css'}
});

await ctx.watch();

const server = await ctx.serve({
  servedir: 'public',
  port: 5173,
});

console.log(`dev server running on http://localhost:${server.port}`);
