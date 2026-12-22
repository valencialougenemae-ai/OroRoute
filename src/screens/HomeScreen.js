
import { useState } from 'react';
import { View, Text } from 'react-native';
import MapView, { Polyline } from 'react-native-maps';
import { Screen, Card, Button, Field, Badge, s } from '../components/UI';
import { useApp } from '../context/AppContext';
import { CDO } from '../data/sampleData';
import { C } from '../constants/theme';

export default function HomeScreen({ navigation }) {
  const { roads, routes, alerts, prefs, setDestination, loading, refresh, routeId } = useApp();
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const best = [...routes].sort((a, b) => a.minutes - b.minutes)[0];
  const chosen = routes.find((r) => r.id === routeId);

  const search = () => {
    if (!text.trim()) return setError('Type a destination first.');
    setError('');
    setDestination(text.trim());
    navigation.navigate('Routes');
  };

  return (
    <Screen title="OroRoute">
      <Text style={s.sub}>Current location: Cagayan de Oro City</Text>

      <Field
        placeholder="Where are you going?"
        value={text}
        onChangeText={setText}
        onSubmitEditing={search}
      />

      {!!error && <Text style={{ color: C.Heavy }}>{error}</Text>}
      <Button label="Find routes" onPress={search} />

      <MapView style={{ height: 260, borderRadius: 16 }} initialRegion={CDO}>
        {roads.map((r) => (
          <Polyline
            key={`${r.id}-${routeId}`}
            coordinates={r.path}
            strokeColor={C[r.level]}
            strokeWidth={chosen?.roadId === r.id ? 10 : 5}
          />
        ))}
      </MapView>

      <Card>
        <Text style={s.heading}>Traffic summary (sample data)</Text>
        {roads.map((r) => (
          <View
            key={r.id}
            style={{ flexDirection: 'row', justifyContent: 'space-between' }}
          >
            <Text>{r.name}</Text>
            <Badge level={r.level} />
          </View>
        ))}
      </Card>

      {alerts.filter((a) => prefs[a.type]).slice(0, 1).map((a) => (
        <Card key={a.id} onPress={() => navigation.navigate('Alerts')}>
          <Text style={s.heading}>Alert: {a.road}</Text>
          <Text>{a.message}</Text>
        </Card>
      ))}

      {best && (
        <Card onPress={() => navigation.navigate('Routes')}>
          <Text style={s.heading}>Recommended: {best.name}</Text>
          <Text>{best.minutes} min, {best.km} km</Text>
        </Card>
      )}

      <Button
        label={loading ? 'Refreshing...' : 'Refresh traffic'}
        onPress={refresh}
      />
    </Screen>
  );
}
