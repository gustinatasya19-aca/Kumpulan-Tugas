
import React from "react";
import { useTheme } from "../context/ThemeContext";

function Header() {

    const { theme, toggleTheme } = useTheme();

    return (
        <header className="header">
            <div>
                <h1> Buku Kontak Interaktif </h1>
                <p>Kelola kontak teman, keluarga, dan rekan kerja.</p>
            </div>

            <button
                className="theme-button"
                onClick={toggleTheme}
            >
                {theme === "light" ? "🌙 Tema Gelap" : "☀️ Tema Terang"}
            </button>
        </header>
    );
}

export default Header;
