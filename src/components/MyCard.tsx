import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Image, Text } from 'tamagui';
import artifactListStyle from '../design/styles/artifactListStyle';

type MyButtonProps = {
    artifact: any,
    onPress: () => void
};

const MyCard: React.FC<MyButtonProps> = ({ artifact, onPress }) => {
    return (
        <TouchableOpacity
            style={artifactListStyle.cardBack}
            onPress={onPress}
            accessible>
            <Image
                source={{ uri: `data:image/jpeg;base64,${artifact.artifactImages[0]}` }}
                style={artifactListStyle.cardImage}
            />
            <Text
                style={artifactListStyle.cardText}
            >
                {artifact.artifactName[0].text || 'Ismeretlen tárgy'}
            </Text>
        </TouchableOpacity>
    );
};

export default MyCard;