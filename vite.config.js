// import { defineConfig } from 'vite'
// import react, { reactCompilerPreset } from '@vitejs/plugin-react'
// import babel from '@rolldown/plugin-babel'
// import tailwindcss from '@tailwindcss/vite' // ✅ REQUIRED

// export default defineConfig({
//   plugins: [
//     react(),
//     babel({
//       presets: [reactCompilerPreset()]
//     }),
//     tailwindcss(), // ✅ REQUIRED
//   ],
// })
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [tailwindcss(), react()],
});