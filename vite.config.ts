import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [svelte()],
  // Lets browser code read KERNSTRA_* variables (typed in src/vite-env.d.ts).
  envPrefix: ['VITE_', 'KERNSTRA_'],
});
