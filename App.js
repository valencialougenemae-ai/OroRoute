
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppProvider, useApp } from './src/context/AppContext';
import Tabs from './src/navigation/Tabs';
import AuthScreen from './src/screens/AuthScreen';
import { Splash, Loading } from './src/screens/StartScreens';

function Root() {
  const { booting, user, loading, roads } = useApp();

  if (booting) return <Splash />;
  if (!user) return <AuthScreen />;
  if (loading && !roads.length) return <Loading />;

  return (
    <NavigationContainer>
      <Tabs />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <Root />
      </AppProvider>
    </SafeAreaProvider>
  );
}
