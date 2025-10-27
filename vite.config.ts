import { defineConfig } from "vite";
import checker from "vite-plugin-checker";
import react from "@vitejs/plugin-react";
import tsconfigpath from "vite-tsconfig-paths"

export default defineConfig({
  plugins: [tsconfigpath(), checker({ typescript: true }), react()],
});
