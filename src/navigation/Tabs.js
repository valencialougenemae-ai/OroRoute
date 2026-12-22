
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import RoutesScreen from '../screens/RoutesScreen';
import AlertsScreen from '../screens/AlertsScreen';
import ProfileScreen from '../screens/ProfileScreen';

import { C } from '../constants/theme';

const Tab = createBottomTabNavigator();

const tabs = [
  ['Home', HomeScreen, 'home'],
  ['Routes', RoutesScreen, 'navigate'],
  ['Alerts', AlertsScreen, 'notifications'],
  ['Profile', ProfileScreen, 'person']
];

export default function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: C.red
      }}
    >
      {tabs.map(([name, component, icon]) => (
        <Tab.Screen
          key={name}
          name={name}
          component={component}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name={icon} color={color} size={size} />
            )
          }}
        />
      ))}
    </Tab.Navigator>
  );
}
