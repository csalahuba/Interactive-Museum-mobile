import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Image, Text } from 'tamagui';
import artifactListStyle from '../designs/styles/artifactListStyle';
import { useTheme } from '../providers/ThemeProvider';

type MyButtonProps = {
    artifact: any,
    onPress: () => void
};

const MyCard: React.FC<MyButtonProps> = ({ artifact, onPress }) => {
    const { theme } = useTheme();

    return (
        <TouchableOpacity
            style={artifactListStyle(theme).cardBack}
            onPress={onPress}
            accessible>
            <Image
                source={{ uri: `data:image/jpeg;base64,${artifact.artifactImages[0]}` }}
                style={artifactListStyle(theme).cardImage}
            />
            <Text
                style={artifactListStyle(theme).cardText}
            >
                {artifact.artifactName[0].text || 'Ismeretlen tárgy'}
            </Text>
        </TouchableOpacity>
    );
};

export default MyCard;