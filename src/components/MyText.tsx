import React from "react";
import { Text } from "tamagui";
import typography from "../designs/tokens/typography";
import { useTheme } from "../providers/ThemeProvider";

type MyTextProps = {
    children: React.ReactNode
};

const MyText: React.FC<MyTextProps> = ({ children }) => {
    const { theme } = useTheme();

    return (
        <Text
            color={theme.text}
            fontSize={typography.size.m}
            fontWeight={typography.weight.regular}
            fontFamily={typography.family}
            lineHeight={typography.lineHeight.m}
        >
            {children}
        </Text>
    );
};

export default MyText;