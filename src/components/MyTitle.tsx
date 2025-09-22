import React from "react";
import { Text } from "tamagui";
import themes from "../designs/themes/themes";
import typography from "../designs/tokens/typography";

type MyTextProps = {
    title: string,
    marginTop?: number,
    marginBottom?: number
};

const MyTitle: React.FC<MyTextProps> = ({ title, marginTop, marginBottom }) => {
    return (
        <Text
            color={themes.light.primary}
            fontSize={typography.size.xxl}
            fontWeight={typography.weight.bold}
            fontFamily={typography.family}
            lineHeight={typography.lineHeight.xxl}
            marginTop={marginTop ? marginTop : null}
            marginBottom={marginBottom ? marginBottom : null}
            alignSelf="center"
        >
            {title}
        </Text>
    );
};

export default MyTitle;