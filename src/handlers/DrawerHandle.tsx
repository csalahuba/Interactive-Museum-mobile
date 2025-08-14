import { DrawerActions, useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function DrawerHandle() {
    const navigation = useNavigation();

    return (
        <TouchableOpacity
            style={styles.handle}
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        >
            <Text style={{ color: 'white' }}>≡</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    handle: {
        position: 'absolute',
        left: 0,
        top: '50%',
        backgroundColor: 'blue',
        padding: 10,
        borderTopRightRadius: 5,
        borderBottomRightRadius: 5,
    },
});
