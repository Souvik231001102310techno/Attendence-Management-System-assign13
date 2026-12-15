
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  base: "/Attendence-Management-System-assign13/",

  plugins: [
    react()
  ],

  test: {
    environment: "node"
  }
});
