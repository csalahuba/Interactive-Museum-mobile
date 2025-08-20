import { BottomTabBarButtonProps } from "@react-navigation/bottom-tabs";
import React from "react";
import { TouchableOpacity } from "react-native";
import { Text } from "tamagui";
import tabButtonStyle from "../designs/styles/tabButtonStyle";
import tabStyle from "../designs/styles/tabStyle";
import { useTheme } from "../providers/ThemeProvider";

type MyTabProps = {
    focused: boolean,
    title: string,
    props: BottomTabBarButtonProps
};

const MyTabs: React.FC<MyTabProps> = ({ focused, title, props }) => {
    const { theme } = useTheme();
    return (
        <TouchableOpacity
            onPress={props.onPress}
            style={tabButtonStyle(focused)}
        >
            <Text style={tabStyle(theme).text}>{title}</Text>
        </TouchableOpacity>);
};

export default MyTabs;