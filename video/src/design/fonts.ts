import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { loadFont as loadPlusJakarta } from "@remotion/google-fonts/PlusJakartaSans";

const poppins = loadPoppins("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const jakarta = loadPlusJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export const FONTS = {
  display: `${poppins.fontFamily}, "Segoe UI", sans-serif`,
  body: `${jakarta.fontFamily}, ${poppins.fontFamily}, "Segoe UI", sans-serif`,
  zh: `"Microsoft YaHei", "PingFang SC", "Noto Sans SC", ${poppins.fontFamily}, sans-serif`,
} as const;
