import MyButton from '@/src/components/MyButton';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'tamagui';

export default function StreetMap() {
    const router = useRouter();
    const { t } = useTranslation();
    return (
        <View flex={1}>
            <Text>{t('streetMap.StreetMap')}</Text>

            <MyButton title={t('streetMap.Back')} onPress={() => router.push('/')} />
            <MyButton title={t('streetMap.Next')} onPress={() => router.push('/tabs/Interactive/MuseumInfo')} />
        </View>
    );
}