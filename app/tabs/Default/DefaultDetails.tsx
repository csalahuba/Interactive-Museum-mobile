import { getArtifacts } from '@/src/api/services/artifactService';
import { ArtifactDto } from '@/src/api/types';
import MyButton from '@/src/components/MyButton';
import MyText from '@/src/components/MyText';
import artifactDetailStyle from '@/src/designs/styles/artifactDetailStyle';
import { useTheme } from '@/src/providers/ThemeProvider';
import { getArtifactDetailText, getArtifactShortText } from '@/src/utils/artifactFunctions';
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
    const [details, setDetail] = useState<string>('');
    const [shortDetails, setShortDetail] = useState<string>('');

    const lang = i18n.language.toUpperCase();

    useEffect(() => {
        const loadArtifactId = async () => {
            try {
                const atf = await AsyncStorage.getItem(ARTIFACT_KEY);
                if (atf) {
                    setArtifactId(JSON.parse(atf));
                }
            } catch (e) {
                Toast.show(t('defaultDetails.CantLoadArtifacts'), Toast.LONG);
            }
        };

        loadArtifactId();
    }, []);

    useEffect(() => {
        if (!artifactId) return;

        const fetchArtifact = async () => {
            try {
                const artifacts: ArtifactDto[] = await getArtifacts(undefined, artifactId);
                if (artifacts.length > 0) {
                    setArtifact(artifacts[0]);
                    const detail = getArtifactDetailText(artifacts[0], lang);

                    const shortDetail = getArtifactShortText(artifacts[0], lang);

                    setDetail(detail);
                    setShortDetail(shortDetail);
                }
            } catch (e) {
                Toast.show(t('defaultDetails.CantLoadArtifacts'), Toast.LONG);
            }
        };

        fetchArtifact();

    }, [artifactId, i18n.language]);

    return (
        <ScrollView>
            <ScrollView horizontal style={artifactDetailStyle(theme).ImageScroll}>
                {artifact ? artifact.artifactImages.map((image: any, index: number) => (
                    <Image
                        key={index}
                        source={{ uri: `data:image/jpeg;base64,${image}` }}
                        style={artifactDetailStyle(theme).Image}
                    />
                )) : null}
            </ScrollView>
            <View style={artifactDetailStyle(theme).ImageScroll}>
                {artifact ? (!more ? <MyText>{shortDetails}</MyText> : <MyText>{details}</MyText>) : null}
                <MyButton title={!more ? t('defaultDetails.More') : t('defaultDetails.Less')} style={artifactDetailStyle(theme).button} onPress={() => setMore(!more)} />
            </View>
        </ScrollView>

    );
}