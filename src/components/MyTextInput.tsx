import streetMapStyle from '@/src/designs/styles/streetMapStyle';
import React from 'react';
import { TextInput, TextInputProps } from 'react-native';
import { useTheme } from '../providers/ThemeProvider';

const MyTextInput: React.FC<TextInputProps> = (props) => {
    const { theme } = useTheme();
    return (
        <TextInput
            placeholderTextColor={theme.text}
            style={streetMapStyle(theme).textInput}
            {...props}
        />
    );
};

export default MyTextInput;
