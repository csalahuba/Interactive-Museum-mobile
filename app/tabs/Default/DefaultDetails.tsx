import { getArtifacts } from '@/src/api/services/artifactService';
import MyButton from '@/src/components/MyButton';
import MyText from '@/src/components/MyText';
import artifactDetailStyle from '@/src/designs/styles/artifactDetailStyle';
import { useTheme } from '@/src/providers/ThemeProvider';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import Toast from 'react-native-simple-toast';
import { Image, ScrollView, View } from 'tamagui';

const ARTIFACT_KEY = 'artifact';

export default function DefaultDetails() {
    const [artifactId, setArtifactId] = useState<number | null>(null);
    const [artifact, setArtifact] = useState<any | null>(null);
    const [more, setMore] = useState(false);
    const { theme } = useTheme();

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
                }
            } catch (e) {
                Toast.show('Can\'t load artifact!' + e, Toast.LONG);
            }
        };

        fetchArtifact();

    }, [artifactId]);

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
                {artifact ? (!more ? <MyText>{artifact.artifactDescription[0].text}</MyText> : <MyText>{artifact.shortArtifactDescription[0].text}........................{'\n\n'}</MyText>) : null}
                <MyButton title={more ? 'Less' : 'More'} style={artifactDetailStyle(theme).button} onPress={() => setMore(!more)} />
            </View>
        </ScrollView>

    );
}