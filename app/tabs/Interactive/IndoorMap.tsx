import { useTranslation } from 'react-i18next';
import { Text, View } from 'tamagui';


export default function IndoorMap() {
    const { t } = useTranslation();
    return (
        <View>
            <Text>{t('indoorMap.IndoorMap')}</Text>
        </View>
    );
}