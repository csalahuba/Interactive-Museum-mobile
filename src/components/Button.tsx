import React from "react";
import { Button, Text } from "tamagui";
import color from "../design/tokens/color";

type MyButtonProps = {
    title: string,
    onPress: () => void
};

const MyButton: React.FC<MyButtonProps> = ({ title, onPress }) => {
    return (
        <Button
            backgroundColor={color.light.buttonPrimary}
            hoverStyle={{ backgroundColor: color.light.buttonPrimaryPressed }}
            onPress={onPress}
        >
            <Text color={color.light.textInverse}>{title}</Text>
        </Button>
    );
};

export default MyButton;