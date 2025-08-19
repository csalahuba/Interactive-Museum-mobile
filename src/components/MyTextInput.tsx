import streetMapStyle from '@/src/design/styles/streetMapStyle';
import React from 'react';
import { TextInput, TextInputProps } from 'react-native';
import themes from '../design/themes/themes';

const MyTextInput: React.FC<TextInputProps> = (props) => {
    return (
        <TextInput
            placeholderTextColor={themes.light.text}
            style={streetMapStyle.textInput}
            {...props}
        />
    );
};

export default MyTextInput;
