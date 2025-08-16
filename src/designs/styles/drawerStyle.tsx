import { Theme } from "@/src/providers/ThemeProvider";

const drawerStyle = (theme: Theme): any => {
    return {
        drawer: {
            width: '75%',
            backgroundColor: theme.primary,
            borderTopLeftRadius: 20,
            borderBottomLeftRadius: 20,
            overflow: 'hidden',
        },
        buttonContainer: {
            flex: 1
        },
        pressable: {
            position: 'absolute',
            top: 45,
            right: 20,
            zIndex: 99,
            backgroundColor: theme.secondary,
            borderRadius: 5
        }
    };
};

export default drawerStyle;