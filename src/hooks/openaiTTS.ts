import { Audio } from 'expo-av';
import * as FileSystem from 'expo-file-system';
import { t } from 'i18next';
import Toast from 'react-native-simple-toast';
export async function openaiTTS(text: string, langCode: string) {
    try {
        const API_KEY = 'cdf12eea77fc4c04a854ab0be6e7b7c3';
        const url = `http://api.voicerss.org/?key=${API_KEY}&hl=${langCode}&c=MP3&f=44khz_16bit_stereo&src=${encodeURIComponent(text)}`;
        const fileUri = FileSystem.cacheDirectory + `tts_${Date.now()}.mp3`;

        const response = await FileSystem.downloadAsync(url, fileUri);
        if (!response || !response.uri) {
            Toast.show(t('indoorMap.unableToLoadTTS'), Toast.SHORT);
            return;
        }
        const { sound } = await Audio.Sound.createAsync({ uri: response.uri });
        await sound.playAsync();

        sound.setOnPlaybackStatusUpdate((status: any) => {
            if (status.didJustFinish) {
                sound.unloadAsync();
            }
        });

    } catch (err) {
        Toast.show(t('indoorMap.ttsError') + err, Toast.SHORT);
    }
}
