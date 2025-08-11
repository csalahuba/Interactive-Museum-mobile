import { StyleSheet } from "react-native";

const chooseModeStyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    buttons: {
        width: 250,
        height: 50,
        marginBottom: 30,
        opacity: 0.8
    }
});

export default chooseModeStyle;