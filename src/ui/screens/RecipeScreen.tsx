import { View, Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { UnistylesRuntime } from 'react-native-unistyles';

export default function RecipeScreen() {
    return (
        <View style={styles.container}>
            <Text>Recipe Screen!</Text>
            <Text>My device is using the {UnistylesRuntime.colorScheme} scheme.</Text>
        </View>
    )
}

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#fff',
//         alignItems: 'center',
//         justifyContent: 'center',
//     },
// });

const styles = StyleSheet.create((theme) => ({
    container: {
        flex: 1,
        backgroundColor: theme.colors.primary
    }

}))
