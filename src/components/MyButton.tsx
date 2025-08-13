import React from 'react';
import { Button, Text } from 'tamagui';
import themes from '../design/themes/themes';
import spacing from '../design/tokens/spacing';

type MyButtonProps = {
    title: string,
    onPress: () => void
};

const MyButton: React.FC<MyButtonProps> = ({ title, onPress }) => {
    return (
        <Button
            backgroundColor={themes.light.button}
            hoverStyle={{ backgroundColor: themes.light.tab_active }}
            onPress={onPress}
            height={spacing.size.xl}
        >
            <Text color={themes.light.text}>{title}</Text>
        </Button>
    );
};

export default MyButton;