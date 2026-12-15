import { paraglideVitePlugin } from '@inlang/paraglide-js'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'
import { router } from 'sv-router/vite-plugin'

// https://vite.dev/config/
export default defineConfig({
  plugins: [paraglideVitePlugin({ project: "./src/messages/project.inlang", outdir: "./src/lib/paraglide", emitTsDeclarations: true }),
    svelte(),
    router()
  ],
  base: process.env.VITE_BASE_PATH ?? '/'
})
