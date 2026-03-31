import { createStackNavigator } from '@react-navigation/stack';
import CoinDetailScreen from '../screens/CoinDetailScreen';
import CoinListScreen from '../screens/CoinListScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="CoinListScreen" component={CoinListScreen} />
      <Stack.Screen name="CoinDetailScreen" component={CoinDetailScreen} />
    </Stack.Navigator>
  );
}