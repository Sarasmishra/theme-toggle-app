import React, { useState, useEffect } from "react";
import ThemedBox from "./ThemedBox";

function ThemeApp() {
  const [theme, setTheme] = useState("light");

  // Bonus: Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("appTheme");
    if (savedTheme) setTheme(savedTheme);
  }, []);

  // Bonus: Save theme to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("appTheme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const appStyles = {
    minHeight: "100vh",
    padding: "20px",
    backgroundColor: theme === "light" ? "#ffffff" : "#121212",
    color: theme === "light" ? "#000" : "#fff",
    transition: "all 0.3s ease",
  };

  return (
    <div style={appStyles}>
      <h1>Theme Toggle App</h1>
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      <ThemedBox theme={theme} text="Box 1 - Themed" />
      <ThemedBox theme={theme} text="Box 2 - Themed" />
      <ThemedBox theme={theme} text="Box 3 - Themed" />
    </div>
  );
}

export default ThemeApp;
