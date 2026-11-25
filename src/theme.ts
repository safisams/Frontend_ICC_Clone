import { createTheme, type MantineColorsTuple } from "@mantine/core";

// Brand green (#1b8633) at index 6, Mantine's default primary shade.
const brand: MantineColorsTuple = [
  "#e8f5eb",
  "#d0e9d6",
  "#a2d3ad",
  "#70bb81",
  "#47a65d",
  "#2c9945",
  "#1b8633",
  "#146628",
  "#0f5320",
  "#083f16",
];

export const theme = createTheme({
  primaryColor: "brand",
  colors: { brand },
  fontFamily: "var(--font-rubik), sans-serif",
  headings: { fontFamily: "var(--font-rubik), sans-serif" },
  lineHeights: { md: "1.5" },
  // Match the Bootstrap breakpoints used by the original site
  breakpoints: { xs: "36em", sm: "48em", md: "62em", lg: "75em", xl: "87.5em" },
});
