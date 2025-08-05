import MyButton from '@/src/components/MyButton';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'tamagui';

export default function Questionnaire() {
    const router = useRouter();
    const { t } = useTranslation();
    return (
        <View>
            <Text>{t('questionnaire.Questionnaire')}</Text>
            <MyButton title={t('questionnaire.Next')} onPress={() => router.push('/tabs/Interactive/IndoorMap')} />
            <MyButton title={t('default.Back')} onPress={() => router.push('/ChoseMode')} />
        </View>
    );
}