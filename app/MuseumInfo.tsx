import MyButton from '@/src/components/MyButton';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'tamagui';


export default function MuseumInfo() {
    const router = useRouter();
    const { t } = useTranslation();
    return (
        <View>
            <Text>{t('museumInfo.MuseumInfo')}</Text>
            <MyButton title={t('museumInfo.Next')} onPress={() => router.push('/ChoseMode')} />
            <MyButton title={t('default.Back')} onPress={() => router.push('/')} />
        </View>
    );
}