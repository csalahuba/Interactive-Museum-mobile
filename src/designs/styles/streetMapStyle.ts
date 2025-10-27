import { Theme } from "@/src/providers/ThemeProvider";

const streetMapStyle = (theme: Theme): any => {
    return {
        container: {
            flex: 1,
            padding: 10
        },
        mapContainer: {
            flex: 1
        },
        markerBubble: {
            width: 35,
            height: 35,
            borderRadius: 25,
            backgroundColor: theme.tab_active.val,
            justifyContent: 'center',
            alignItems: 'center',
            elevation: 4
        },
        markerImage: {
            width: 30,
            height: 30,
            borderRadius: 22,
            resizeMode: 'cover',
        },
        nextButton: {
            position: 'absolute',
            backgroundColor: theme.map_components.val,
            top: 680,
            height: 30,
            left: 210,
        },
        prevButton: {
            position: 'absolute',
            backgroundColor: theme.map_components.val,
            top: 680,
            height: 30,
            left: 80,
        },
        textInput: {
            position: "absolute",
            top: 22,
            backgroundColor: theme.map_components.val,
            width: 300,
            height: 40,
            left: 10,
            color: theme.text.val,
            borderRadius: 20
        },
        loading: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: '00000088',
            justifyContent: 'center',
            alignItems: 'center'
        }
    };
};

export default streetMapStyle;