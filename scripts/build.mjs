import { build } from 'esbuild';
import babel from 'esbuild-plugin-babel';

await build({
  entryPoints: ['src/index.js'],
  outdir: 'public/assets',
  bundle: true,
  format: 'esm',
  sourcemap: true,
  entryNames: '[name]',
  define: { 'process.env.NODE_ENV': '"development"' },
  plugins: [babel()],
});
