import React from "react";
import { Image } from "react-native";
import { View } from "tamagui";
import streetMapStyle from "../designs/styles/streetMapStyle";
import { useTheme } from "../providers/ThemeProvider";

type MyMarkerProps = {
    museum: any
};

const MyMarker: React.FC<MyMarkerProps> = ({ museum }) => {
    const { theme } = useTheme();
    return (
        <View style={streetMapStyle(theme).markerBubble}>
            <Image
                source={{ uri: `data:image/jpeg;base64,${museum.museumImages[0]}` }}
                style={streetMapStyle(theme).markerImage}
            />
        </View>
    );
};

export default MyMarker;