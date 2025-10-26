import { useTheme } from "@/src/providers/ThemeProvider";
import { ViewStyle } from "react-native";

const tabButtonStyle = (focused: boolean): ViewStyle => {
    const { theme } = useTheme();
    return {
        backgroundColor: focused ? theme.tab_active.val : theme.tab_inactive.val,
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 20,
        marginHorizontal: 10,
        alignItems: 'center',
        justifyContent: 'center',
    };
};

export default tabButtonStyle;