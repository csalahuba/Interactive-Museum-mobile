
import { Theme } from "@/src/providers/ThemeProvider";

const tabStyle = (theme: Theme): any => {
    return {
        barStyle: {
            backgroundColor: 'transparent',
            position: 'absolute',
            elevation: 0,
            borderTopWidth: 0,
            height: 60,
        },
        text: {
            color: theme.text.val
        }
    };
};

export default tabStyle;