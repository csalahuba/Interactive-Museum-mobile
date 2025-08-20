import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Text, View } from 'react-native';

export default function StreetMap() {
    const router = useRouter();
    const { t } = useTranslation();

    return (
        <View>
            <Text>{t('streetMap.StreetMap')}</Text>
            <Button title={t('streetMap.Back')} onPress={() => router.push('/')} />
            <Button title={t('streetMap.Next')} onPress={() => router.push('/tabs/Interactive/MuseumInfo')} />
        </View>
    );
}