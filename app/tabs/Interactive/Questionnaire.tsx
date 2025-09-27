import MyButton from '@/src/components/MyButton';
import MyText from '@/src/components/MyText';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'tamagui';

export default function Questionnaire() {
    const router = useRouter();
    const { t } = useTranslation();
    return (
        <View>
            <MyText>{t('questionnaire.Questionnaire')}</MyText>
            <MyButton title={t('questionnaire.Next')} onPress={() => router.push('/tabs/Interactive/IndoorMap')} />
            <MyButton title={t('questionnaire.Back')} onPress={() => router.push('/ChoseMode')} />
        </View>
    );
}