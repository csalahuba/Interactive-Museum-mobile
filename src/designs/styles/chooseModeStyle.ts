import { Theme } from "@/src/providers/ThemeProvider";
import { Dimensions } from "react-native";

const chooseModeStyle = (theme: Theme): any => {
    return {
        container: {
            flex: 1,
            backgroundColor: theme.video_background.val,

        },
        overlay: {
            position: 'absolute',
            alignSelf: 'center',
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
    };
};

export default chooseModeStyle;