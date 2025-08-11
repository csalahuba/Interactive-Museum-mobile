import { StyleSheet } from "react-native";
import themes from "../themes/themes";

const loadingScreenStyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    title: {
        fontSize: 32,
        color: themes.light.primary,
        fontWeight: 'bold',
        marginBottom: 40,
    },
    activityIndicator: {
        height: 30,
        width: 30,
        color: themes.light.primary
    }
});

export default loadingScreenStyle;