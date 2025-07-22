import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Text, View } from 'react-native';

export default function Questionnaire() {
    const router = useRouter();
    const { t } = useTranslation();
    return (
        <View>
            <Text>{t('questionnaire.Questionnaire')}</Text>
            <Button title={t('questionnaire.Next')} onPress={() => router.push('/tabs/Interactive/IndoorMap')} />
        </View>
    );
}