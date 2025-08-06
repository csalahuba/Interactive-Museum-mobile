import MyText from '@/src/components/MyText';
import { useTranslation } from 'react-i18next';
import { View } from 'tamagui';

export default function DefaultDetails() {
    const { t } = useTranslation();
    return (
        <View>
            <MyText>{t('defaultDetails.DefaultDetails')}</MyText>
        </View>
    );
}