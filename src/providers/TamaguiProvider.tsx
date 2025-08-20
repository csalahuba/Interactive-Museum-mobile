import React from "react";
import Toast from 'react-native-simple-toast';
import { TamaguiProvider } from "tamagui";
import config from '../designs/tamagui.config';

function AppProvider({ children }: { children: React.ReactNode }) {

    if (!config) {
        Toast.show('Tamagui config is undefined', Toast.LONG);
        throw new Error('Tamagui config is undefined');
    }
    return (
        <TamaguiProvider config={config} defaultTheme='light'>
            {children}
        </TamaguiProvider>
    );
}

export default AppProvider;
