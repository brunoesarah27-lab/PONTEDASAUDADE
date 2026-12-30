import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Caminhos relativos: o site funciona na raiz de um domínio ou em uma subpasta.
  base: './',
  plugins: [react()],
});
