import React from "react";
import { TextStyle } from "react-native";
import { Text } from "tamagui";
import typography from "../designs/tokens/typography";
import { useTheme } from "../providers/ThemeProvider";

type MyTextProps = {
    children: React.ReactNode,
    margin?: number,
    title?: boolean,
    style?: TextStyle | TextStyle[];
};

const MyText: React.FC<MyTextProps> = ({ children, margin, title, style }) => {
    const { theme } = useTheme();

    return (
        <Text
            color={theme.text}
            marginTop={10}
            fontSize={title ? typography.size.l : typography.size.m}
            fontWeight={title ? typography.weight.bold : typography.weight.regular}
            fontFamily={typography.family}
            lineHeight={title ? typography.lineHeight.l : typography.lineHeight.m}
            marginLeft={margin}
            style={style}
        >
            {children}
        </Text>
    );
};

export default MyText;