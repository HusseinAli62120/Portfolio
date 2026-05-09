import { Outlet } from "react-router-dom";
import { ThemeProvider } from "../utils/ThemeProvider";

export default function Root() {
  return (
    <ThemeProvider storageKey="light">
      <Outlet />
    </ThemeProvider>
  );
}
