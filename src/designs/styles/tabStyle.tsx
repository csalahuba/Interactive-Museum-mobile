
import { Theme } from "@/src/providers/ThemeProvider";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const tabStyle = (theme: Theme): any => {
    const insets = useSafeAreaInsets();
    return {
        barStyle: {
            backgroundColor: 'transparent',
            position: 'absolute',
            elevation: 0,
            borderTopWidth: 0,
            height: 100,
            marginBottom: insets.bottom - 40
        },
        text: {
            color: theme.text.val
        }
    };
};

export default tabStyle;