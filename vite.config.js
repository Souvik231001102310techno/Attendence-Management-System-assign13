
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vitest/config";

export default defineConfig({
  base: "/Attendence-Management-System-assign13/",

  plugins: [
    react(),
    babel({
      presets: [reactCompilerPreset()],
    }),
  ],

  test: {
    environment: "node",
  },
});
