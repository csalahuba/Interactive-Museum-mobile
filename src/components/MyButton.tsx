import React from "react";
import { Button, Text } from "tamagui";
import themes from "../design/themes/themes";
import spacing from "../design/tokens/spacing";

type MyButtonProps = {
    title: string,
    onPress: () => void,
    opacity?: number,
};

const MyButton: React.FC<MyButtonProps> = ({ title, opacity, onPress }) => {
    return (
        <Button
            backgroundColor={themes.light.button}
            hoverStyle={{ backgroundColor: themes.light.tab_active }}
            onPress={onPress}
            height={spacing.size.xl}
            opacity={opacity ? opacity : 1}
        >
            <Text color={themes.light.text}>{title}</Text>
        </Button>
    );
};

export default MyButton;