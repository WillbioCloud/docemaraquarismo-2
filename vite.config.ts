import { cpSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const DEFAULT_HERO_VIDEO = 'https://res.cloudinary.com/dxplpg36m/video/upload/v1797200945/docemaraquarismo_vfjcfn.webm'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'HERO_VIDEO_')
  const tank = env.HERO_VIDEO_TANK || DEFAULT_HERO_VIDEO
  if (tank && !/^https:\/\/res\.cloudinary\.com\/[^/]+\/video\/upload\/.+\.webm$/i.test(tank)) {
    throw new Error('Configure HERO_VIDEO_TANK com a URL WebM do aquário no Cloudinary.')
  }

  return {
    define: { __HERO_VIDEO__: JSON.stringify(tank || null) },
    build: { copyPublicDir: false },
    plugins: [react(), {
      name: 'exclude-local-hero-videos',
      apply: 'build',
      writeBundle({ dir }) {
        cpSync(resolve('public'), resolve(dir!), {
          recursive: true,
          filter(path) {
            // Keep archived variants in the local Media Lab, outside production.
            const file = path.replaceAll('\\', '/')
            if (file.endsWith('/media/hero/background/tank-light.webm')) return !tank
            return !/\/media\/(?:hero\/(?:fish|fallbacks|background\/.*\.(?:webm|mp4|mov|avi|mkv))|fish)$/i.test(file)
          },
        })
      },
    }],
    server: { host: '0.0.0.0', allowedHosts: true },
  }
})
