import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import GameScreen from "./(tabs)/index";
import InventoryScreen from "./(tabs)/inventory";

const Stack = createNativeStackNavigator();

export default function App() {

    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Game">
                <Stack.Screen name="Game" component={GameScreen} options={{ title:
                "Início" }} />
                <Stack.Screen name="Inventory" component={InventoryScreen} options={{
                title: "Detalhes" }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}