import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Text, View } from 'tamagui';
import color from './src/design/color';
import i18n from './src/i18n/Translation';

export default function Settings() {
    const router = useRouter();
    const { t } = useTranslation();
    return (
        <View>
            <Text>{t('settings.Settings')}</Text>
            <Button backgroundColor={color.light.background_button} onPress={() => i18n.changeLanguage('hu')} ><Text>HU</Text></Button>
            <Button backgroundColor={color.light.background_button} onPress={() => i18n.changeLanguage('ro')} ><Text>RO</Text></Button>
            <Button backgroundColor={color.light.background_button} onPress={() => i18n.changeLanguage('en')} ><Text>EN</Text></Button>
            <Button backgroundColor={color.light.background_button} onPress={() => router.push('/')} >{t('settings.Back')}</Button>
        </View>
    );
}