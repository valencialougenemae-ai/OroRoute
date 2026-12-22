import { View, Text, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../constants/theme';

export const Splash = () => (
  <View style={{
    flex: 1,
    backgroundColor: C.red,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25
  }}>
    <View style={{
      width: 145,
      height: 145,
      borderRadius: 75,
      backgroundColor: '#FFFFFF',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 25
    }}>
      <Ionicons name="location" size={85} color={C.red} />
    </View>

    <Text style={{
      fontSize: 38,
      fontWeight: 'bold',
      color: '#FFFFFF',
      letterSpacing: 1
    }}>
      OroRoute
    </Text>

    <Text style={{
      fontSize: 15,
      color: '#FFFFFF',
      marginTop: 10,
      letterSpacing: 1
    }}>
      SMARTER ROUTES. SMOOTHER TRAVEL.
    </Text>

    <View style={{
      width: 65,
      height: 4,
      backgroundColor: '#FFFFFF',
      borderRadius: 5,
      marginTop: 30
    }} />

    <Text style={{
      color: '#FFFFFF',
      fontSize: 12,
      position: 'absolute',
      bottom: 45
    }}>
      Your journey starts here.
    </Text>
  </View>
);

export const Loading = () => (
  <View style={{
    flex: 1,
    backgroundColor: C.white,
    alignItems: 'center',
    justifyContent: 'center'
  }}>
    <Ionicons name="location" size={65} color={C.red} />
    <ActivityIndicator size="large" color={C.red} style={{ marginTop: 20 }} />
    <Text style={{ color: C.text, marginTop: 12 }}>
      Preparing your routes...
    </Text>
    <Text style={{ color: C.grey, marginTop: 5 }}>
      Please wait
    </Text>
  </View>
);