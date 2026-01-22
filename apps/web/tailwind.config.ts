import baseConfig from "@repo/tailwind/config";
import type { Config } from "tailwindcss";

const config: Config = {
  ...baseConfig,
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
  ],
};

export default config;
