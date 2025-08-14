import { StyleSheet } from 'react-native';
import themes from '../themes/themes';

const artifactListStyle = StyleSheet.create({
    container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'flex-start',
        gap: 10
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
        borderColor: themes.light.border,
        borderWidth: 0.8,
        padding: 10,
        borderRadius: 12,
        alignItems: 'center',
        width: 140,
        margin: 15,
        marginLeft: 25
    },
    cardImage: {
        width: 120,
        height: 120,
        borderWidth: 0.8,
        borderColor: themes.light.border,
        borderRadius: 12,
        marginBottom: 8
    },
    cardText: {
        fontSize: 14,
        color: themes.light.text,
        textAlign: 'center',
        width: 120
    }
});

export default artifactListStyle;