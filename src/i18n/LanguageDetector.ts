import AsyncStorage from '@react-native-async-storage/async-storage';
import { LanguageDetectorAsyncModule } from 'i18next';
import { NativeModules, Platform } from 'react-native';
import Toast from 'react-native-simple-toast';

const LANGUAGE_KEY = 'user-language';

function getDeviceLanguage(): string {
    try {
        if (Platform.OS === 'ios') {
            const locale =
                NativeModules.SettingsManager?.settings?.AppleLocale ||
                NativeModules.SettingsManager?.settings?.AppleLanguages?.[0];
            return locale?.split('_')[0] || 'en';
        } else if (Platform.OS === 'android') {
            const locale = NativeModules.I18nManager?.localeIdentifier;
            return locale?.split('_')[0] || 'en';
        }
    } catch (e) {
        Toast.show('Device language detection error: ' + e, Toast.LONG);
    }
    return 'en';
}

const languageDetector: LanguageDetectorAsyncModule = {
    type: 'languageDetector',
    async: true,
    detect: (callback) => {
        AsyncStorage.getItem(LANGUAGE_KEY)
            .then((lang) => {
                if (lang) {
                    callback(lang);
                } else {
                    const deviceLang = getDeviceLanguage();
                    callback(deviceLang);
                }
            })
            .catch((e) => {
                Toast.show('Language detection failed: ' + e, Toast.LONG);
                callback('en');
            });
    },
    init: () => { },
    cacheUserLanguage: async (lng) => {
        try {
            await AsyncStorage.setItem(LANGUAGE_KEY, lng);
        } catch (e) {
            Toast.show('Failed to cache language: ' + e, Toast.LONG);
        }
    },
};

export default languageDetector;
