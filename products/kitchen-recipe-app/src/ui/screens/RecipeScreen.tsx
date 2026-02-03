import { View, Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { UnistylesRuntime } from 'react-native-unistyles';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RecipeScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <View>
                <Text>Recipe Screen!</Text>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create((theme) => ({
    container: {
        flex: 1,
        backgroundColor: theme.colors.primary
    }
}))
