import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

interface ThemeContextType {
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({children}: {children: ReactNode}){
    const [theme, setTheme] = useState<'light' |'dark'>("light");
    const toggleTheme = () =>
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme(): ThemeContextType{
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
    return ctx;
}