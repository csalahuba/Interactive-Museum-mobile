import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import themes from '../designs/themes/themes';

export type Theme = typeof themes.light;

type ThemeMode = 'light' | 'dark' | 'system';

type ThemeContextType = {
    theme: Theme;
    mode: ThemeMode;
    setMode: React.Dispatch<React.SetStateAction<ThemeMode>>;
};

const ThemeContext = createContext<ThemeContextType>({
    theme: themes.light,
    mode: 'system',
    setMode: () => { },
});

type ThemeProviderProps = {
    children: ReactNode;
};

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
    const colorScheme = useColorScheme();
    const [mode, setMode] = useState<ThemeMode>('system');
    const [theme, setTheme] = useState<Theme>(themes.light);

    useEffect(() => {
        if (mode === 'system') {
            setTheme(themes[colorScheme ?? 'light']);
        } else {
            setTheme(themes[mode]);
        }
    }, [colorScheme, mode]);

    return (
        <ThemeContext.Provider value={{ theme, mode, setMode }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
