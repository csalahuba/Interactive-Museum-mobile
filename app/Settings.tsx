import MyButton from '@/src/components/MyButton';
import MyText from '@/src/components/MyText';
import settingsScreenStyle from '@/src/designs/styles/settingsScreenStyle';
import { useTheme } from '@/src/providers/ThemeProvider';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Toast from 'react-native-simple-toast';
import { View } from 'tamagui';
import i18n from '../src/i18n/Translation';

const THEME_KEY = 'ThemeKey';
const LANGUAGE_KEY = 'user-language';


export default function Settings() {
    const { t } = useTranslation();
    const { theme, mode, setMode } = useTheme();
    const [lang, setLang] = useState('en');

    useEffect(() => {
        AsyncStorage.getItem(LANGUAGE_KEY)
            .then((lang) => {
                if (lang) {
                    setLang(lang);
                }
            })
            .catch((e) => {
                Toast.show(t('settings.LangDetectFail'), Toast.LONG);
            });
    }, []);

    return (
        <View style={settingsScreenStyle().container}>
            <MyText margin={90} title={true}>{t('settings.Settings')}</MyText>

            <View style={settingsScreenStyle().text}>
                <Ionicons name='language-sharp' size={24} color={theme.text.val} style={settingsScreenStyle().icon} />
                <MyText margin={5}>{t('settings.Lang')}</MyText>
            </View>
            <MyButton active={lang === 'hu'} title='HU' onPress={() => { i18n.changeLanguage('hu'); setLang('hu'); }} style={settingsScreenStyle().button} />
            <MyButton active={lang === 'ro'} title='RO' onPress={() => { i18n.changeLanguage('ro'); setLang('ro'); }} style={settingsScreenStyle().button} />
            <MyButton active={lang === 'en'} title='EN' onPress={() => { i18n.changeLanguage('en'); setLang('en'); }} style={settingsScreenStyle().button} />

            <View style={settingsScreenStyle().text}>
                <MaterialCommunityIcons name='theme-light-dark' size={24} color={theme.text.val} style={settingsScreenStyle().icon} />
                <MyText margin={5}>{t('settings.Themes')}</MyText>
            </View>
            <MyButton
                active={mode === 'light' ? true : false}
                title={t('settings.Light')}
                onPress={async () => {
                    setMode('light');
                    await AsyncStorage.setItem(THEME_KEY, 'light');
                }}
                style={settingsScreenStyle().button}
            />
            <MyButton
                active={mode === 'dark' ? true : false}
                title={t('settings.Dark')}
                onPress={async () => {
                    setMode('dark');
                    await AsyncStorage.setItem(THEME_KEY, 'dark');
                }}
                style={settingsScreenStyle().button}
            />
            <MyButton
                active={mode === 'system' ? true : false}
                title={t('settings.System')}
                onPress={async () => {
                    setMode('system');
                    await AsyncStorage.setItem(THEME_KEY, 'system');
                }}
                style={settingsScreenStyle().button}
            />
        </View>
    );
}
