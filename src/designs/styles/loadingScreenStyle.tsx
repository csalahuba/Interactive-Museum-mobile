import { Theme } from "@/src/providers/ThemeProvider";
import { Dimensions } from "react-native";


const loadingScreenStyle = (theme: Theme): any => {
    return {
        container: {
            flex: 1,
            backgroundColor: theme.video_background,
        },
        overlay: {
            position: 'absolute',
            alignSelf: 'center',
        },
        button: {
            opacity: 0.8,
            width: 150,
            alignSelf: 'center'
        },
        videoView: {
            flex: 1,
            height: Dimensions.get('window').height,
            width: Dimensions.get('window').width + 74
        }
    };
};

export default loadingScreenStyle;