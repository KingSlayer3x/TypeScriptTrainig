import React, {createContext, useContext, useEffect, useState} from "react";
type Theme = "light" | "dark";

interface ThemContextType{
    theme: Theme;
    toggleTheme: () => void;
}

const ThemContext = createContext<ThemContextType | undefined>(undefined);

export const useTheme = (): ThemContextType => {
    const context = useContext(ThemContext);
    if(!context) throw new Error("useTheme must be used within ThemeProvider");
    return context;
};

export const ThemeProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
    const [theme, setTheme] = useState<Theme>("light");
    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };
    useEffect(() => {
        document.body.className = theme;
    }, [theme]);
    return(
        <ThemContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemContext.Provider>
    );
};