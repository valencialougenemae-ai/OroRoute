
import { useState } from 'react';
import { View, Text, Switch } from 'react-native';
import { Screen, Card, Button, Field, s } from '../components/UI';
import { useApp } from '../context/AppContext';
import { C } from '../constants/theme';

export default function ProfileScreen() {
  const { user, login, logout, prefs, togglePref } = useApp();
  const [name, setName] = useState(user.name);

  return (
    <Screen title="Profile">
      <Card>
        <Text style={s.heading}>{user.name}</Text>
        <Text style={s.sub}>{user.email}</Text>
      </Card>

      <Card>
        <Text style={s.heading}>Account settings</Text>
        <Field
          value={name}
          onChangeText={setName}
          placeholder="Display name"
        />
        <Button
          label="Save name"
          onPress={() => name.trim() && login({ ...user, name: name.trim() })}
        />
      </Card>

      <Card>
        <Text style={s.heading}>Notification preferences</Text>

        {[['traffic', 'Traffic alerts'], ['closure', 'Road closures']].map(([key, label]) => (
          <View
            key={key}
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <Text>{label}</Text>
            <Switch
              value={prefs[key]}
              onValueChange={() => togglePref(key)}
              trackColor={{ true: C.red }}
            />
          </View>
        ))}
      </Card>

      <Card>
        <Text style={s.heading}>About OroRoute</Text>
        <Text>
          A traffic monitoring and route recommendation prototype for Cagayan de Oro City. It uses sample data.
        </Text>
      </Card>

      <Button label="Log out" onPress={logout} />
    </Screen>
  );
}
