import MyButton from '@/src/components/MyButton';
import MyText from '@/src/components/MyText';
import settingsScreenStyle from '@/src/designs/styles/settingsScreenStyle';
import { useTheme } from '@/src/providers/ThemeProvider';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from 'react-i18next';
import { View } from 'tamagui';
import i18n from '../src/i18n/Translation';

const THEME_KEY = 'ThemeKey';


export default function Settings() {
    const { t } = useTranslation();
    const { theme, mode, setMode } = useTheme();

    return (
        <View style={settingsScreenStyle().container}>
            <MyText margin={90} title={true}>{t('settings.Settings')}</MyText>
            <View style={settingsScreenStyle().text}>
                <Ionicons name='language-sharp' size={24} color={theme.text.val} style={settingsScreenStyle().icon} />
                {/* eslint-disable-next-line */}
                <MyText margin={5}>Language:</MyText>
            </View>
            <MyButton title='HU' onPress={() => i18n.changeLanguage('hu')} style={settingsScreenStyle().button} />
            <MyButton title='RO' onPress={() => i18n.changeLanguage('ro')} style={settingsScreenStyle().button} />
            <MyButton title='EN' onPress={() => i18n.changeLanguage('en')} style={settingsScreenStyle().button} />

            <View style={settingsScreenStyle().text}>
                <MaterialCommunityIcons name='theme-light-dark' size={24} color={theme.text.val} style={settingsScreenStyle().icon} />
                {/* eslint-disable-next-line */}
                <MyText margin={5}>Themes:</MyText>
            </View>
            <MyButton
                title={`Light ${mode === 'light' ? '(✓)' : ''}`}
                onPress={async () => {
                    setMode('light');
                    await AsyncStorage.setItem(THEME_KEY, 'light');
                }}
                style={settingsScreenStyle().button}
            />
            <MyButton
                title={`Dark ${mode === 'dark' ? '(✓)' : ''}`}
                onPress={async () => {
                    setMode('dark');
                    await AsyncStorage.setItem(THEME_KEY, 'dark');
                }}
                style={settingsScreenStyle().button}
            />
            <MyButton
                title={`System ${mode === 'system' ? '(✓)' : ''}`}
                onPress={async () => {
                    setMode('system');
                    await AsyncStorage.setItem(THEME_KEY, 'system');
                }}
                style={settingsScreenStyle().button}
            />
        </View>
    );
}