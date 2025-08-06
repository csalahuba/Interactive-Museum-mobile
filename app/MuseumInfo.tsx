import MyButton from '@/src/components/MyButton';
import MyText from '@/src/components/MyText';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'tamagui';


export default function MuseumInfo() {
    const router = useRouter();
    const { t } = useTranslation();
    const { museum } = useLocalSearchParams();

    const parsedMuseum = museum ? JSON.parse(museum as string) : null;

    return (
        <View>
            <MyText>{parsedMuseum.museumName.EN}</MyText>
            <MyButton title={t('museumInfo.Next')} onPress={() => router.push('/ChoseMode')} />
            <MyButton title={t('default.Back')} onPress={() => router.push('/')} />
        </View >
    );
}