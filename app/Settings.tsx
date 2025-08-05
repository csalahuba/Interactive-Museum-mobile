import MyButton from '@/src/components/MyButton';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'tamagui';
import i18n from '../src/i18n/Translation';


export default function Settings() {
    const router = useRouter();
    const { t } = useTranslation();
    return (
        <View>
            <Text>{t('settings.Settings')}</Text>
            <MyButton title='HU' onPress={() => i18n.changeLanguage('hu')} />
            <MyButton title='RO' onPress={() => i18n.changeLanguage('ro')} />
            <MyButton title='EN' onPress={() => i18n.changeLanguage('en')} />
            <MyButton title={t('settings.Back')} onPress={() => router.push('/ChoseMode')} />
        </View>
    );
}