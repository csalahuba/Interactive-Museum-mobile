import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Text, View } from 'react-native';


export default function MuseumInfo() {
    const router = useRouter();
    const { t } = useTranslation();
    return (
        <View>
            <Text>{t('museum_info.MuseumInfo')}</Text>
            <Button title={t('museum_info.Next')} onPress={() => router.push('/tabs/Interactive/Questionnaire')} />
        </View>
    );
}