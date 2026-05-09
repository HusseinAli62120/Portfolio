import { Outlet } from "react-router-dom";
import { ThemeProvider } from "../utils/ThemeProvider";
import { Analytics } from "@vercel/analytics/react";

export default function Root() {
  return (
    <ThemeProvider storageKey="light">
      <Outlet />
      <Analytics />
    </ThemeProvider>
  );
}
