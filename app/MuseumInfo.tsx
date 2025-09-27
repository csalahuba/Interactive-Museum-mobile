import MyButton from '@/src/components/MyButton';
import MyText from '@/src/components/MyText';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Toast from 'react-native-simple-toast';
import { View } from 'tamagui';

const MUSEUM_KEY = 'chosen-museum';

export default function MuseumInfo() {
    const router = useRouter();
    const { t } = useTranslation();
    const [museum, setMuseum] = useState<{ id: number, roomNumber: Array<number> } | null>(null);

    useEffect(() => {
        AsyncStorage.getItem(MUSEUM_KEY)
            .then((mus) => {
                if (mus)
                    setMuseum(JSON.parse(mus));
            })
            .catch((e) => {
                Toast.show('Can\'t load museum:' + e, Toast.LONG);
            });
    }, []);


    return (
        <View>
            {museum ? <MyText>{museum.id}</MyText> : null}
            <MyButton title={t('museumInfo.Next')} onPress={() => router.push('/ChoseMode')} />
            <MyButton title={t('museumInfo.Back')} onPress={() => router.push('/')} />
        </View >
    );
}