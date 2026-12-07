
"use client";

import { useEffect, useState } from "react";

export default function useDarkMode() {
    const [isDarkAdmin, setIsDarkAdmin] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem("themeAdmin");
        const isDark = savedTheme === "dark";

        setIsDarkAdmin(isDark);
        document.documentElement.classList.toggle("dark", isDark);
    }, []);

    const toggleTheme = () => {
        setIsDarkAdmin((prev) => {
            const newTheme = !prev;

            document.documentElement.classList.toggle("dark", newTheme);
            localStorage.setItem("themeAdmin", newTheme ? "dark" : "light");

            return newTheme;
        });
    };

    return {
        isDarkAdmin,
        toggleTheme,
    };
}
