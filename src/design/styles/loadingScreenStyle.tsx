import { StyleSheet } from "react-native";
import themes from "../themes/themes";

const loadingScreenStyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: themes.light.video_background,
    },
    overlay: {
        position: 'absolute',
        alignSelf: 'center',
    },
    button: {
        opacity: 0.8,
        width: 150,
        alignSelf: 'center'
    }
});

export default loadingScreenStyle;