import React from 'react';
import { Button, Text } from 'tamagui';
import themes from '../design/themes/themes';
import spacing from '../design/tokens/spacing';

type MyButtonProps = {
    title: string,
    width?: number,
    onPress: () => void
};

const MyButton: React.FC<MyButtonProps> = ({ title, width, onPress }) => {
    return (
        <Button
            backgroundColor={themes.light.button}
            hoverStyle={{ backgroundColor: themes.light.tab_active }}
            borderColor={themes.light.border}
            borderWidth={.8}
            onPress={onPress}
            height={spacing.size.xl}
            width={width}
        >
            <Text color={themes.light.text}>{title}</Text>
        </Button>
    );
};

export default MyButton;