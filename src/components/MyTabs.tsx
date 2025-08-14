import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Text } from 'tamagui';
import tabStyle from '../design/styles/tabStyle';
import themes from '../design/themes/themes';

type MyTabProps = {
    focused: boolean,
    title: string,
    props: BottomTabBarButtonProps
};

const MyTabs: React.FC<MyTabProps> = ({ focused, title, props }) => {
    return (
        <TouchableOpacity
            onPress={props.onPress}
            style={tabButtonStyle(focused)}
        >
            <Text style={tabStyle.text}>{title}</Text>
        </TouchableOpacity>);
};

const tabButtonStyle = (focused: boolean) => ({
    backgroundColor: focused ? themes.light.tab_active : themes.light.tab_inactive,
    borderRadius: 10,
    borderColor: themes.light.border,
    borderWidth: .8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
});

export default MyTabs;