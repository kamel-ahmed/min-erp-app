// lib/ThemeSwitcher.tsx
import React from "react";
import { useTheme } from "@heroui/use-theme";
import { MoonIcon, SunIcon } from "../assets/icons";
import { Button } from "@heroui/button";

export const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <Button
      isIconOnly
      onPress={handleToggle}
      size="sm"
      variant="light"
      className="transition-colors"
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </Button>
  );
};
