import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Text, View } from 'react-native';

export default function StreetMap() {
    const router = useRouter();
    const { t } = useTranslation();
    return (
        <View>
            <Text>{t('street_map.StreetMap')}</Text>
            <Button title={t('street_map.Back')} onPress={() => router.push('/')} />
            <Button title={t('street_map.Next')} onPress={() => router.push('/tabs/Interactive/MuseumInfo')} />
        </View>
    );
}