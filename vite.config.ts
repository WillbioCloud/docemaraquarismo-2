import { cpSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'HERO_VIDEO_')
  const ids = ['tank', 'discus-primary', 'angelfish-primary', 'discus-secondary', 'angelfish-secondary']
  const videos = Object.fromEntries(ids.map(id => [
    id, env['HERO_VIDEO_' + id.toUpperCase().replaceAll('-', '_')],
  ]))
  const remote = Object.keys(env).length > 0
  if (remote && !Object.values(videos).every(url =>
    /^https:\/\/res\.cloudinary\.com\/[^/]+\/video\/upload\/.+\.webm$/i.test(url))) {
    throw new Error('Configure as cinco URLs WebM do Cloudinary para o Hero.')
  }

  return {
    define: { __HERO_VIDEOS__: JSON.stringify(remote ? videos : null) },
    build: { copyPublicDir: !remote },
    plugins: [react(), remote && {
      name: 'exclude-local-hero-videos',
      apply: 'build',
      writeBundle({ dir }) {
        cpSync(resolve('public'), resolve(dir!), {
          recursive: true,
          filter: path => !/[\\/]media[\\/](hero|fish)[\\/].*\.(webm|mp4|mov|avi|mkv)$/i.test(path),
        })
      },
    }],
    server: { host: '0.0.0.0', allowedHosts: true },
  }
})
