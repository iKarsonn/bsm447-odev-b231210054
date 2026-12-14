import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import UniversityListScreen from './screens/UniversityListScreen';
import SavedScreen from './screens/SavedScreen';
import UniversityDetailScreen from './screens/UniversityDetailScreen';

//Alt sekme ve yigin navigasyon nesneleri
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

//Alt sekmeleri iceren ana bilesen
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#1D4ED8',
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Liste') {
            iconName = focused ? 'school' : 'school-outline';
          } else if (route.name === 'Tercih Listem') {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Liste" component={UniversityListScreen} />
      <Tab.Screen name="Tercih Listem" component={SavedScreen} />
    </Tab.Navigator>
  );
}

//Uygulamanin ana giris noktasi
export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Tabs"
            component={MainTabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Detail"
            component={UniversityDetailScreen}
            options={{ title: 'Üniversite Detayı' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}