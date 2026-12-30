import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// './' lets the site work both at username.github.io and username.github.io/repo-name
export default defineConfig({ base: './', plugins: [react()] })
