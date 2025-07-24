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
            // eslint-disable-next-line react-native-a11y/has-accessibility-props
            <Button backgroundColor={color.button_bg} onPress={() => i18n.changeLanguage('hu')} >HU</Button>
            // eslint-disable-next-line react-native-a11y/has-accessibility-props
            <Button backgroundColor={color.button_bg} onPress={() => i18n.changeLanguage('ro')} >RO</Button>
            // eslint-disable-next-line react-native-a11y/has-accessibility-props
            <Button backgroundColor={color.button_bg} onPress={() => i18n.changeLanguage('en')} >EN</Button>
            <Button backgroundColor={color.button_bg} onPress={() => router.push('/')} >{t('settings.Back')}</Button>
        </View>
    );
}