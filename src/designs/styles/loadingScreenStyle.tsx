import { Dimensions } from "react-native";
import config from "../tamagui.config";


const loadingScreenStyle = (): any => {
    return {
        container: {
            flex: 1,
            backgroundColor: config.themes.light.video_background.val,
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