import React from "react";
import { useTheme } from "../context/ThemContext";

const UseContextDemo: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

return (
    <div>
        <h2>useContext example</h2>
        <p>Current Theme: <strong>{theme}</strong></p>
        <button onClick={toggleTheme}>Switch to {theme === "light" ? "Dark" : "Light"} Mode</button>
    </div>
    )
};
export default UseContextDemo;