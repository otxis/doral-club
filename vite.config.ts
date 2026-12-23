import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const VIRTUAL_MODULE_ID = 'virtual:doral-assets';
const RESOLVED_VIRTUAL_ID = '\0' + VIRTUAL_MODULE_ID;

function safeReadDir(dirPath: string): string[] {
  try {
    if (!fs.existsSync(dirPath)) return [];
    return fs
      .readdirSync(dirPath, { withFileTypes: true })
      .filter((entry) => entry.isFile() && !entry.name.startsWith('.'))
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b));
  } catch {
    return [];
  }
}

function doralAssetsPlugin(): Plugin {
  const publicAssetsDir = path.resolve(process.cwd(), 'public', 'assets');

  const getManifestCode = () => {
    const images = safeReadDir(path.join(publicAssetsDir, 'img'));
    const videos = safeReadDir(path.join(publicAssetsDir, 'video'));
    const docs = safeReadDir(path.join(publicAssetsDir, 'docs'));

    return `export const images = ${JSON.stringify(images)};
export const videos = ${JSON.stringify(videos)};
export const docs = ${JSON.stringify(docs)};
export default { images, videos, docs };
`;
  };

  return {
    name: 'doral-assets-manifest',
    resolveId(id) {
      if (id === VIRTUAL_MODULE_ID) {
        return RESOLVED_VIRTUAL_ID;
      }
      return null;
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_ID) {
        return getManifestCode();
      }
      return null;
    },
    configureServer(server) {
      if (!fs.existsSync(publicAssetsDir)) return;
      server.watcher.add(publicAssetsDir);
      const handleFsEvent = (changedPath: string) => {
        if (changedPath.startsWith(publicAssetsDir)) {
          const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID);
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
          }
          server.ws.send({ type: 'full-reload' });
        }
      };
      server.watcher.on('add', handleFsEvent);
      server.watcher.on('unlink', handleFsEvent);
    },
  };
}

export default defineConfig({
  base: '/doral-club/',
  plugins: [react(), tailwindcss(), doralAssetsPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom')) return 'vendor-react';
            if (id.includes('gsap') || id.includes('lenis')) return 'vendor-scroll';
            if (id.includes('framer-motion') || id.includes('lucide-react')) return 'vendor-ui';
          }
          return undefined;
        },
      },
    },
  },
});
