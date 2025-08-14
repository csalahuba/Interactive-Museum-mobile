import React from "react";
import { TamaguiProvider } from "tamagui";
import config from '../designs/tamagui.config';

function AppProvider({ children }: { children: React.ReactNode }) {

    if (!config) {
        console.error('Tamagui config is undefined');
        throw new Error('Tamagui config is undefined');
    }
    return (
        <TamaguiProvider config={config} defaultTheme="light">
            {children}
        </TamaguiProvider>
    );
}

export default AppProvider;
