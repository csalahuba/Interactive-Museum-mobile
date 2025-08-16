import SettingsScreen from '@/app/Settings';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Drawer } from 'react-native-drawer-layout';
import drawerStyle from '../designs/styles/drawerStyle';
import themes from '../designs/themes/themes';
import { useTheme } from './ThemeProvider';

type Props = {
    children: React.ReactNode
}

export default function AppDrawer({ children }: Props) {
    const [open, setOpen] = useState(false);
    const { theme } = useTheme();

    return (
        <Drawer
            open={open}
            onOpen={() => setOpen(true)}
            onClose={() => setOpen(false)}
            drawerPosition="right"
            drawerType="slide"
            drawerStyle={drawerStyle(theme).drawer}
            renderDrawerContent={() => (
                <SettingsScreen />
            )}
        >
            <View style={drawerStyle(theme).buttonContainer}>
                <Pressable
                    style={drawerStyle(theme).pressable}
                    onPress={() => setOpen(!open)}
                >
                    <Ionicons name="settings-outline" size={28} color={theme == themes.light ? 'black' : '#FFFFE7'} />
                </Pressable>

                {children}
            </View>
        </Drawer>
    );
}
