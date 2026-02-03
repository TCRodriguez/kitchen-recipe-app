import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import {IngredientScreen, RecipeScreen, ShoppingListScreen} from '@/screens';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: styles.header.backgroundColor
            },
            // headerShadowVisible: false // Gets rid of that "harline" separating the header from the body of the screen
          }}
        

        >
          <Tab.Screen
            name="Recipes"
            component={RecipeScreen}
          />
          <Tab.Screen
            name="Ingredients"
            component={IngredientScreen}
          />
          <Tab.Screen
            name="Shopping List"
            component={ShoppingListScreen}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>

    // <View style={styles.container}>
    //   <Text>Open up App.tsx to start working on your app!</Text>
    //   <StatusBar style="auto" />
    // </View>
  );
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });

const styles = StyleSheet.create((theme) => ({
    container: {
        flex: 1,
        backgroundColor: theme.colors.primary
    },
    header: {
      backgroundColor: theme.colors.primary
    }


}))
