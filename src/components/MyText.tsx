import React from 'react';
import { Text } from 'tamagui';
import themes from '../design/themes/themes';
import typography from '../design/tokens/typography';

type MyTextProps = React.ComponentProps<typeof Text> & {
    children: React.ReactNode
};

const MyText: React.FC<MyTextProps> = ({ children, ...rest }) => {
    return (
        <Text
            color={themes.light.text}
            fontSize={typography.size.m}
            fontWeight={typography.weight.regular}
            fontFamily={typography.family}
            lineHeight={typography.lineHeight.m}
            {...rest}
        >
            {children}
        </Text>
    );
};

export default MyText;