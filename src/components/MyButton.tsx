import React from "react";
import { StyleProp, TextStyle, ViewStyle } from "react-native";
import { Button, Text } from "tamagui";
import spacing from "../designs/tokens/spacing";
import { useTheme } from "../providers/ThemeProvider";

type MyButtonProps = {
    active?: boolean,
    title: string,
    onPress: () => void,
    style?: StyleProp<ViewStyle>,
    styleText?: StyleProp<TextStyle>

};

const MyButton: React.FC<MyButtonProps> = ({ active = true, title, style, styleText, onPress }) => {
    const { theme } = useTheme();
    return (
        <Button
            backgroundColor={active ? theme.button.val : theme.button_inactive.val}
            hoverStyle={{ backgroundColor: theme.tab_active.val }}
            pressStyle={{ backgroundColor: theme.button_inactive.val, borderColor: theme.button_inactive.val }}
            onPress={onPress}
            height={spacing.size.xl}
            style={style ? style : undefined}
        >
            <Text color={theme.text.val} style={styleText}>{title}</Text>
        </Button>
    );
};

export default MyButton;