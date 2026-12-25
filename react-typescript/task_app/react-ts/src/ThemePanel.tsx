import { useTheme } from "./ThemeContext";

export default function ThemePanel(){
    const { theme, toggleTheme } = useTheme();
    const panelStyle: React.CSSProperties = {
        padding: 16,
        marginTop: 16,
        background: theme === 'light' ? '#f0f0f0' : '#333',
        color: theme === 'light' ? '#000' : '#fff',
        borderRadius: 0,
    };

    return (
        <div style={panelStyle}>
            <p>Current Theme: {theme}</p>
            <button onClick={toggleTheme}>Toggle Theme</button>
        </div>
    )
}
