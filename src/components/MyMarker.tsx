import React from "react";
import { Image } from "react-native";
import { View } from "tamagui";
import streetMapStyle from "../design/styles/streetMapStyle";

type MyMarkerProps = {
    museum: any
};

const MyMarker: React.FC<MyMarkerProps> = ({ museum }) => {
    return (
        <View style={streetMapStyle.markerBubble}>
            <Image
                source={{ uri: `data:image/jpeg;base64,${museum.museumImages[0]}` }}
                style={streetMapStyle.markerImage}
            />
        </View>
    );
};

export default MyMarker;