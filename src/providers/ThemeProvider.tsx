import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import themes from '../designs/themes/themes';

export type Theme = typeof themes.light;

type ThemeContextType = {
    theme: Theme;
    setTheme: React.Dispatch<React.SetStateAction<Theme>>;
};

const ThemeContext = createContext<ThemeContextType>({
    theme: themes.light,
    setTheme: () => { },
});

type ThemeProviderProps = {
    children: ReactNode;
};

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
    const colorScheme = useColorScheme();
    const [theme, setTheme] = useState<Theme>(themes.light);

    useEffect(() => {
        setTheme(themes[colorScheme ?? 'light']);
    }, [colorScheme, theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
