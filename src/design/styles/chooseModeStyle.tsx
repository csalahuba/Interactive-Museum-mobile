import { Dimensions, StyleSheet } from "react-native";
import themes from "../themes/themes";

const chooseModeStyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: themes.light.video_background,
    },
    overlay: {
        position: 'absolute',
        alignItems: 'center'
    },
    buttons: {
        width: 250,
        height: 50,
        marginBottom: 30,
        opacity: 0.8
    },
    back_button: {
        position: 'absolute',
        marginTop: 35,
        marginLeft: 20,
        opacity: 0.8
    },
    videoView: {
        flex: 1,
        height: Dimensions.get('window').height,
        width: Dimensions.get('window').width + 74
    }
});

export default chooseModeStyle;