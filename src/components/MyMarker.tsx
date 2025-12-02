import React from "react";
import { Image, TouchableOpacity } from "react-native";
import streetMapStyle from "../designs/styles/streetMapStyle";
import { useTheme } from "../providers/ThemeProvider";

type MyMarkerProps = {
    museum: any;
    onPress: () => void;
};

const MyMarker: React.FC<MyMarkerProps> = ({ museum, onPress }) => {
    const { theme } = useTheme();
    return (
        <TouchableOpacity
            onPress={onPress}
            style={streetMapStyle(theme).markerBubble}
        >
            <Image
                source={{ uri: `data:image/jpeg;base64,${museum.museumImages}` }}
                style={streetMapStyle(theme).markerImage}
            />
        </TouchableOpacity>
    );
};

export default MyMarker;