import { StyleSheet } from 'react-native';
import themes from '../themes/themes';

const artifactDetailStyle = StyleSheet.create({
    Image: {
        width: 200,
        height: 200,
        borderWidth: 0.8,
        borderColor: themes.light.border,
        borderRadius: 12,
        margin: 10,
        marginRight: 0
    },
    ImageScroll: {
        backgroundColor: themes.light.secondary,
        margin: 5,
        borderRadius: 8
    },
    descriptionContainer: {
        margin: 15,
        alignItems: 'center'
    },
    button: {
        width: 100,
        borderColor: themes.light.border,
        borderWidth: .8
    }
});

export default artifactDetailStyle;