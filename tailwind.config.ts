import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { forest: "#174D35", lime: "#B8E35A", ink: "#101712" } } },
  plugins: []
};
export default config;
