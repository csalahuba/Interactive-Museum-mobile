import React from 'react';
import { useTranslation } from 'react-i18next';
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
    const { i18n } = useTranslation();

    const lang = i18n.language.toUpperCase();
    const nameEntry = artifact.artifactName.find((entry: any) => entry.lang === lang);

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
                {nameEntry?.text || 'Ismeretlen tárgy'}
            </Text>
        </TouchableOpacity>
    );
};

export default MyCard;