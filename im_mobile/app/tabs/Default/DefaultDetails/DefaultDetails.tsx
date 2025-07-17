import { useTranslation } from "react-i18next";
import { Text, View } from 'react-native';

export default function DefaultDetails() {
    const { t } = useTranslation();
    return (
        <View>
            <Text>{t('default_details.DefaultDetails')}</Text>
        </View>
    )
}