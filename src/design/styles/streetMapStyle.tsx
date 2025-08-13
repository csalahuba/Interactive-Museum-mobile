import { StyleSheet } from 'react-native';
import themes from '../themes/themes';

const streetMapStyle = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10
    },
    mapContainer: {
        flex: 1
    },
    markerBubble: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: themes.light.tab_active,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4
    },
    markerImage: {
        width: 44,
        height: 44,
        borderRadius: 22,
        resizeMode: 'cover',
    },
    nextButton: {
        position: 'absolute',
        backgroundColor: themes.light.map_components,
        top: 680,
        height: 30,
        left: 220,
    },
    prevButton: {
        position: 'absolute',
        backgroundColor: themes.light.map_components,
        top: 680,
        height: 30,
        left: 100,
    },
    textInput: {
        position: 'absolute',
        top: 22,
        backgroundColor: themes.light.map_components,
        width: 300,
        height: 40,
        left: 10,
        color: themes.light.text,
        borderRadius: 20
    }
});

export default streetMapStyle;