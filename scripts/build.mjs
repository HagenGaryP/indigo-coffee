import { build } from 'esbuild';
import babel from 'esbuild-plugin-babel';

const mode = process.env.NODE_ENV || 'development';
const isProd = mode === 'production';

await build({
  entryPoints: ['src/index.js'],
  outdir: 'public/assets',
  bundle: true,
  format: 'esm',
  sourcemap: !isProd,
  entryNames: '[name]',
  minify: isProd,
  define: { 'process.env.NODE_ENV': JSON.stringify(mode) },
  plugins: [
    babel({
      filter: /\.[jt]sx?$/,
    }),
  ],
  loader: { '.css': 'css'}
});
