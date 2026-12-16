"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "../ui/button";

export const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <Button className="size-icon border-black! dark:border-transparent!" variant="ghost" />;

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      className="size-icon cursor-pointer border-black! text-black hover:bg-black/5 dark:border-transparent! dark:text-[#FAFAFA] dark:hover:bg-white/10"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
    >
      {isDark ? <Sun /> : <Moon />}
    </Button>
  );
};