import { Theme } from "@/src/providers/ThemeProvider";

const drawerStyle = (theme: Theme): any => {
    return {
        drawer: {
            width: '75%',
            backgroundColor: theme.primary.val,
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
            backgroundColor: theme.secondary.val,
            borderRadius: 5
        }
    };
};

export default drawerStyle;