import { readFileSync } from 'node:fs';
import { defineConfig } from 'rolldown';

const readDeps = (path: string): Record<string, string> =>
  JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
    .dependencies ?? {};

const dependencies = Object.fromEntries(
  Object.entries({
    ...readDeps('../../packages/backend/package.json'),
    ...readDeps('./package.json'),
  }).filter(([, version]) => !version.startsWith('workspace:')),
);

export default defineConfig([
  {
    input: 'src/main.ts',
    platform: 'node',
    tsconfig: 'tsconfig.app.json',
    external: (id) =>
      Object.keys(dependencies).some(
        (dep) => id === dep || id.startsWith(`${dep}/`),
      ),
    output: {
      dir: 'dist',
      cleanDir: true,
      format: 'cjs',
      entryFileNames: 'index.cjs',
      sourcemap: true,
    },
    plugins: [
      {
        name: 'firebase-manifest',
        generateBundle() {
          const manifest = {
            name: 'liturgo-firebase',
            private: true,
            main: 'index.cjs',
            engines: { node: '24' },
            dependencies,
          };
          this.emitFile({
            type: 'asset',
            fileName: 'package.json',
            source: JSON.stringify(manifest, null, 2),
          });
        },
      },
    ],
  },
]);
