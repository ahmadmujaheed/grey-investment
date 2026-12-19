import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function AppPreferences() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className="app-preferences">
      <button
        type="button"
        className="app-icon-button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      >
        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </div>
  );
}
