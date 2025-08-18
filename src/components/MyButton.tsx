import React from "react";
import { StyleProp, ViewStyle } from "react-native";
import { Button, Text, } from "tamagui";
import spacing from "../designs/tokens/spacing";
import { useTheme } from "../providers/ThemeProvider";

type MyButtonProps = {
    title: string,
    onPress: () => void,
    style?: StyleProp<ViewStyle>
};

const MyButton: React.FC<MyButtonProps> = ({ title, style, onPress }) => {
    const { theme } = useTheme();
    return (
        <Button
            backgroundColor={theme.button}
            hoverStyle={{ backgroundColor: theme.tab_active }}
            onPress={onPress}
            height={spacing.size.xl}
            style={style ? style : undefined}
        >
            <Text color={theme.text}>{title}</Text>
        </Button>
    );
};

export default MyButton;