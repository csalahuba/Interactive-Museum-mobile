import React from "react";
import { Text } from "tamagui";
import themes from "../design/themes/themes";
import typography from "../design/tokens/typography";

type MyTextProps = {
    children: React.ReactNode,
    marginTop?: number,
    marginBottom?: number
};

const MyTitle: React.FC<MyTextProps> = ({ children, marginTop, marginBottom }) => {
    return (
        <Text
            color={themes.light.primary}
            fontSize={typography.size.xxl}
            fontWeight={typography.weight.bold}
            fontFamily={typography.family}
            lineHeight={typography.lineHeight.xl}
            marginTop={marginTop ? marginTop : null}
            marginBottom={marginBottom ? marginBottom : null}
            alignSelf="center"
        >
            {children}
        </Text>
    );
};

export default MyTitle;