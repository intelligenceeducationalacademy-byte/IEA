import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

// Runs the /api functions (normally Vercel serverless functions) inside `npm run dev` and
// `npm run preview`, so the admin panel works on this computer. Without a GITHUB_TOKEN in
// .env.local, saves go straight to src/content and public/uploads ("local" store).
function adminApi() {
  const setup = (mode, load) => (server) => {
    const env = loadEnv(mode, process.cwd(), '')
    for (const key of ['ADMIN_PASSWORD_HASH', 'SESSION_SECRET', 'GITHUB_TOKEN', 'GITHUB_REPO', 'GITHUB_BRANCH', 'CLOUDINARY_CLOUD_NAME', 'CLOUDINARY_API_KEY', 'CLOUDINARY_API_SECRET', 'RESEND_API_KEY', 'CONTACT_TO', 'CONTACT_FROM']) {
      if (env[key]) process.env[key] = env[key]
    }
    process.env.IEA_CONTENT_STORE = env.GITHUB_TOKEN ? 'github' : 'local'

    server.middlewares.use(async (req, res, next) => {
      const url = new URL(req.url, 'http://localhost')
      const match = /^\/api\/([a-z-]+)$/.exec(url.pathname)
      if (!match) return next()
      const file = path.resolve('api', `${match[1]}.js`)
      if (!fs.existsSync(file)) { res.statusCode = 404; return res.end() }

      // Parse JSON bodies like Vercel does (6 MB cap).
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        const chunks = []
        let size = 0
        for await (const c of req) {
          size += c.length
          if (size > 6 * 1024 * 1024) { res.statusCode = 413; return res.end() }
          chunks.push(c)
        }
        const raw = Buffer.concat(chunks).toString('utf8')
        try { req.body = raw && String(req.headers['content-type'] || '').includes('json') ? JSON.parse(raw) : raw } catch { req.body = null }
      }
      try {
        const mod = await load(file)
        await mod.default(req, res)
      } catch (e) {
        console.error(e)
        if (!res.headersSent) { res.statusCode = 500; res.end('{"ok":false}') }
      }
    })
  }
  return {
    name: 'iea-admin-api',
    configureServer(server) {
      setup('development', (f) => server.ssrLoadModule(f))(server)
    },
    configurePreviewServer(server) {
      setup('production', (f) => import(pathToFileURL(f).href))(server)
    },
  }
}

// Writes /version.json with the git commit this build came from. After the admin panel
// publishes, it polls this file to tell when the new version is live.
function buildStamp() {
  return {
    name: 'iea-build-stamp',
    apply: (_config, env) => env.command === 'build' && !env.isSsrBuild,
    generateBundle() {
      const commit = process.env.VERCEL_GIT_COMMIT_SHA || 'local'
      this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ commit, builtAt: new Date().toISOString() }) })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), adminApi(), buildStamp()],
})
