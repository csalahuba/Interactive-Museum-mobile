import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Text, View } from 'react-native';
import i18n from './src/i18n/Translation';

export default function Settings() {
    const router = useRouter();
    const { t } = useTranslation();
    const a = 5
    return (
        <View>
            <Text>{t('settings.Settings')}</Text>
            <Button title='HU' onPress={() => i18n.changeLanguage('hu')} />
            <Button title='RO' onPress={() => i18n.changeLanguage('ro')} />
            <Button title='EN' onPress={() => i18n.changeLanguage('en')} />
            <Button title={t('settings.Back')} onPress={() => router.push('/')} />
        </View>
    );
}