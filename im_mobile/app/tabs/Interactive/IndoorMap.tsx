import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';


export default function IndoorMap() {
    const { t } = useTranslation();
    return (
        <View>
            <Text>{t('indoor_map.IndoorMap')}</Text>
        </View>
    );
}