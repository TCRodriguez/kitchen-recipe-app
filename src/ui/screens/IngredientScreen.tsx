import { View, Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export default function IngredientScreen() {
    return (
        <View style={styles.container}>
            <Text>Ingredients Screen!</Text>
        </View>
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
