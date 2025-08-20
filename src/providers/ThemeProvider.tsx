import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import config from '../designs/tamagui.config';

const THEME_KEY = 'ThemeKey';

export type Theme = typeof config.themes.light;

export type ThemeMode = 'light' | 'dark' | 'system';

type ThemeContextType = {
    theme: Theme;
    mode: ThemeMode;
    setMode: React.Dispatch<React.SetStateAction<ThemeMode>>;
};

const ThemeContext = createContext<ThemeContextType>({
    theme: config.themes.light,
    mode: 'system',
    setMode: () => { },
});

type ThemeProviderProps = {
    children: ReactNode;
};

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
    const colorScheme = useColorScheme();
    const [mode, setMode] = useState<ThemeMode>('system');
    const [theme, setTheme] = useState<Theme>(config.themes.light);

    useEffect(() => {
        AsyncStorage.getItem(THEME_KEY)
            .then((thm) => {
                if (thm === 'light' || thm === 'dark' || thm === 'system') {
                    setMode(thm);
                }
            })
            .catch((e) => {
                console.error('Language detection failed:', e);
            });
    }, []);

    useEffect(() => {
        if (mode === 'system') {
            setTheme(config.themes[colorScheme ?? 'light']);
        } else {
            setTheme(config.themes[mode]);
        }
    }, [colorScheme, mode]);

    return (
        <ThemeContext.Provider value={{ theme, mode, setMode }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
