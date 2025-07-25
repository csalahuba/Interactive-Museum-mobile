import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Text, View } from 'tamagui';
import color from '../../../src/design/tokens/color';

export default function Questionnaire() {
    const router = useRouter();
    const { t } = useTranslation();
    return (
        <View>
            <Text>{t('questionnaire.Questionnaire')}</Text>
            <Button backgroundColor={color.light.buttonPrimary} onPress={() => router.push('/tabs/Interactive/IndoorMap')} >{t('questionnaire.Next')}</Button>
        </View>
    );
}