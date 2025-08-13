import { getArtifacts } from '@/src/api/services/artifactService';
import MyButton from '@/src/components/MyButton';
import MyText from '@/src/components/MyText';
import artifactDetailStyle from '@/src/design/styles/ArtifactDetailStyle';
import themes from '@/src/design/themes/themes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, ScrollView } from 'tamagui';

const ARTIFACT_KEY = 'artifact';

export default function DefaultDetails() {
    const { t } = useTranslation();
    const [artifactId, setArtifactId] = useState<number | null>(null);
    const [artifact, setArtifact] = useState<any | null>(null);
    const [more, setMore] = useState(false);

    useEffect(() => {
        const loadArtifactId = async () => {
            try {
                const atf = await AsyncStorage.getItem(ARTIFACT_KEY);
                if (atf) {
                    setArtifactId(JSON.parse(atf));
                }
            } catch (e) {
                console.error('Can\'t load artifactId:', e);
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
                }
            } catch (e) {
                console.error('Can\'t load artifact!', e);
            }
        };

        fetchArtifact();

    }, [artifactId]);

    return (
        <ScrollView>
            <ScrollView horizontal style={{ backgroundColor: themes.light.secondary, margin: 5, borderRadius: 8 }}>
                {artifact ? artifact.artifactImages.map((image: any, index: number) => (<Image
                    key={index}
                    source={{ uri: `data:image/jpeg;base64,${image}` }}
                    style={artifactDetailStyle.Image}
                />)) : null}
            </ScrollView>
            {artifact ? (more ? <MyText>{artifact.artifactDescription[0].text}</MyText> : <MyText>{artifact.shortArtifactDescription[0].text}</MyText>) : null}
            <MyButton title={more ? 'Less' : 'More'} onPress={() => setMore(!more)} />
        </ScrollView>

    );
}