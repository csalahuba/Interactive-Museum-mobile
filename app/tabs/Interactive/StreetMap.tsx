import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Text, View } from 'tamagui';
import color from '../../../src/design/tokens/color';

export default function StreetMap() {
    const router = useRouter();
    const { t } = useTranslation();
    return (
        <View flex={1}>
            <Text>{t('streetMap.StreetMap')}</Text>

            <Button backgroundColor={color.light.buttonPrimary} onPress={() => router.push('/')} >{t('streetMap.Back')}</Button>
            <Button backgroundColor={color.light.buttonPrimary} onPress={() => router.push('/tabs/Interactive/MuseumInfo')} >{t('streetMap.Next')}</Button>
        </View>
    );
}