import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#090909", gold: "#c6a56b" }, fontFamily: { display: ["Georgia", "serif"] } } },
  plugins: []
};
export default config;