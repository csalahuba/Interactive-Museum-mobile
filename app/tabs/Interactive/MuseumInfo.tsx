import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Text, View } from 'tamagui';
import color from '../../../src/design/tokens/color';


export default function MuseumInfo() {
    const router = useRouter();
    const { t } = useTranslation();
    return (
        <View>
            <Text>{t('museumInfo.MuseumInfo')}</Text>
            <Button backgroundColor={color.light.buttonPrimary} onPress={() => router.push('/tabs/Interactive/Questionnaire')} >{t('museumInfo.Next')}</Button>
        </View>
    );
}