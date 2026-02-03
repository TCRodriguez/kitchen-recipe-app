import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export default function BaseScreen() {
    return (
        <View style={styles.container}></View>
    )

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
