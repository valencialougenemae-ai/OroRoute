
import { Text } from 'react-native';
import { Screen, Card, Badge, s } from '../components/UI';
import { useApp } from '../context/AppContext';

export default function RoutesScreen() {
  const { routes, destination, routeId, setRouteId } = useApp();
  const sorted = [...routes].sort((a, b) => a.minutes - b.minutes);

  return (
    <Screen title="Routes">
      <Text style={s.sub}>
        {destination ? `To: ${destination}` : 'Search a destination on Home.'} (sample estimates)
      </Text>

      {sorted.map((r, i) => (
        <Card
          key={r.id}
          selected={r.id === routeId}
          onPress={() => setRouteId(r.id)}
        >
          <Text style={s.heading}>{r.name}</Text>
          <Text>
            {i === 0 ? 'Fastest route' : 'Alternative route'}: {r.minutes} min, {r.km} km
          </Text>
          <Badge level={r.level} />
          <Text style={s.sub}>
            {r.id === routeId
              ? 'Selected, highlighted on the Home map'
              : 'Tap to select'}
          </Text>
        </Card>
      ))}
    </Screen>
  );
}
