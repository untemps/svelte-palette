import adapter from '@sveltejs/adapter-vercel'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vitest/config'

export default defineConfig({
	plugins: [
		sveltekit({
			// Deploying the demo to Vercel: use the Vercel adapter explicitly and pin the
			// serverless runtime so the build no longer derives it from the build Node version
			// (Vercel builds on Node 24 because of engines ">=22"). See https://svelte.dev/docs/kit/adapter-vercel.
			adapter: adapter({ runtime: 'nodejs22.x' }),
		}),
	],
})
