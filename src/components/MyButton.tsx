import React from "react";
import { StyleProp, ViewStyle } from "react-native";
import { Button, Text } from "tamagui";
import themes from "../design/themes/themes";
import spacing from "../design/tokens/spacing";

type MyButtonProps = {
    title: string,
    onPress: () => void,
    style?: StyleProp<ViewStyle>
};

const MyButton: React.FC<MyButtonProps> = ({ title, style, onPress }) => {
    return (
        <Button
            backgroundColor={themes.light.button}
            hoverStyle={{ backgroundColor: themes.light.tab_active }}
            onPress={onPress}
            height={spacing.size.xl}
            style={style ? style : undefined}
        >
            <Text color={themes.light.text}>{title}</Text>
        </Button>
    );
};

export default MyButton;