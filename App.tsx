import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import {IngredientScreen, RecipeScreen, ShoppingListScreen} from '@/screens';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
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
