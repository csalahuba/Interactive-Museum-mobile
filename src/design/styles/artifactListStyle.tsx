import { StyleSheet } from 'react-native';
import themes from '../themes/themes';

const artifactListStyle = StyleSheet.create({
    container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
        gap: 10,
        marginTop: 20
    },
    pickerContainerBig: {
        margin: 25,
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center'
    },
    pickerContainerSmall: {
        backgroundColor: themes.light.secondary,
        borderRadius: 12,
        borderColor: themes.light.border,
        borderWidth: .8
    },
    picker: {
        height: 10,
        width: 140,
        opacity: 1,
        color: themes.light.text
    },
    header: {
        marginRight: 20
    },
    cardBack: {
        backgroundColor: themes.light.secondary,
        padding: 10,
        borderRadius: 12,
        alignItems: 'center',
        width: 160,
    },
    cardImage: {
        width: 140,
        height: 140,
        borderWidth: 0.8,
        borderColor: themes.light.border,
        borderRadius: 12,
        marginBottom: 8
    },
    cardText: {
        fontSize: 14,
        color: themes.light.text,
        textAlign: 'center',
        width: 140
    }
});

export default artifactListStyle;