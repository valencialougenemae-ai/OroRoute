
import { useState } from 'react';
import { Text, Pressable } from 'react-native';
import { Screen, Field, Button, s } from '../components/UI';
import { useApp } from '../context/AppContext';
import { C } from '../constants/theme';

export default function AuthScreen() {
  const { login } = useApp();
  const [signup, setSignup] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = () => {
    if (signup && !name.trim()) return setError('Enter your name.');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError('Enter a valid email address.');
    if (password.length < 6) return setError('Password needs at least 6 characters.');

    // Demo login only: the password is not checked or saved.
    login({ name: name.trim() || email.split('@')[0], email: email.trim() });
  };

  return (
    <Screen title={signup ? 'Create account' : 'Welcome to OroRoute'}>
      {signup && <Field placeholder="Name" value={name} onChangeText={setName} />}
      <Field placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <Field placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      {!!error && <Text style={{ color: C.Heavy }}>{error}</Text>}
      <Button label={signup ? 'Sign up' : 'Log in'} onPress={submit} />
      <Pressable onPress={() => { setSignup(!signup); setError(''); }}>
        <Text style={[s.sub, { textAlign: 'center' }]}>
          {signup ? 'I already have an account' : 'Create an account'}
        </Text>
      </Pressable>
    </Screen>
  );
}
