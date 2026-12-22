
import { Text } from 'react-native';
import { Screen, Card, Badge, s } from '../components/UI';
import { useApp } from '../context/AppContext';

export default function AlertsScreen() {
  const { alerts, prefs } = useApp();
  const shown = alerts.filter((a) => prefs[a.type]);

  return (
    <Screen title="Traffic alerts">
      {!shown.length && (
        <Text style={s.sub}>No alerts. Turn them on in Profile.</Text>
      )}

      {shown.map((a) => (
        <Card key={a.id}>
          <Text style={s.heading}>
            {a.type === 'closure' ? 'Road closure: ' : ''}{a.road}
          </Text>
          <Text>{a.message}</Text>
          <Badge level={a.level} />
          <Text style={s.sub}>Today, {a.time} (sample)</Text>
        </Card>
      ))}
    </Screen>
  );
}
