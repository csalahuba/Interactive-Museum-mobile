import { getArtifacts } from '@/src/api/services/artifactService';
import MyButton from '@/src/components/MyButton';
import MyText from '@/src/components/MyText';
import artifactDetailStyle from '@/src/designs/styles/artifactDetailStyle';
import { useTheme } from '@/src/providers/ThemeProvider';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Toast from 'react-native-simple-toast';
import { Image, ScrollView, View } from 'tamagui';

const ARTIFACT_KEY = 'artifact';

export default function DefaultDetails() {
    const { t, i18n } = useTranslation();
    const [artifactId, setArtifactId] = useState<number | null>(null);
    const [artifact, setArtifact] = useState<any | null>(null);
    const [more, setMore] = useState(false);
    const { theme } = useTheme();
    const [detail, setDetail] = useState();
    const [shortDetail, setShortDetail] = useState();

    const lang = i18n.language.toUpperCase();

    useEffect(() => {
        const loadArtifactId = async () => {
            try {
                const atf = await AsyncStorage.getItem(ARTIFACT_KEY);
                if (atf) {
                    setArtifactId(JSON.parse(atf));
                }
            } catch (e) {
                Toast.show('Can\'t load artifactId:' + e, Toast.LONG);
            }
        };

        loadArtifactId();
    }, []);

    useEffect(() => {
        if (!artifactId) return;

        const fetchArtifact = async () => {
            try {
                const response = await getArtifacts(undefined, artifactId);
                if (response.data.length > 0) {
                    setArtifact(response.data[0]);
                    const detailEntry = response.data[0].artifactDescription?.find((entry: any) => entry.lang === lang) ||
                        response.data[0].artifactDetail?.find((entry: any) => entry.lang === 'EN');

                    console.log(detailEntry)

                    const shortDetailEntry = response.data[0].shortArtifactDescription?.find((entry: any) => entry.lang === lang) ||
                        response.data[0].artifactDetail?.find((entry: any) => entry.lang === 'EN');

                    console.log(shortDetailEntry)

                    setDetail(detailEntry?.text || '');
                    setShortDetail(shortDetailEntry?.text || '');
                }
            } catch (e) {
                console.log('Can\'t load artifact!' + e);
            }
        };

        fetchArtifact();

    }, [artifactId, i18n.language]);

    return (
        <ScrollView>
            <ScrollView horizontal style={artifactDetailStyle(theme).ImageScroll}>
                {artifact ? artifact.artifactImages.map((image: any, index: number) => (<Image
                    key={index}
                    source={{ uri: `data:image/jpeg;base64,${image}` }}
                    style={artifactDetailStyle(theme).Image}
                />)) : null}
            </ScrollView>
            <View style={artifactDetailStyle(theme).ImageScroll}>
                {artifact ? (!more ? <MyText>{detail}</MyText> : <MyText>{shortDetail}</MyText>) : null}
                <MyButton title={more ? t('defaultDetails.More') : t('defaultDetails.Less')} style={artifactDetailStyle(theme).button} onPress={() => setMore(!more)} />
            </View>
        </ScrollView>

    );
}