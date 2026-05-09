import { createContext } from "react";
import type { Theme } from "../types/Theme";

type themeContextType = {
  theme: Theme;
  setTheme: React.Dispatch<React.SetStateAction<Theme>>;
};
const themeContext = createContext<themeContextType>({
  theme: "light" as Theme,
  setTheme: () => {},
});

export default themeContext;
