import {
  ScrollView,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { C } from '../constants/theme';

export const Screen = ({ title, children }) => (
  <SafeAreaView style={s.screen} edges={['top']}>
    <ScrollView
      contentContainerStyle={s.body}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={s.title}>{title}</Text>
      {children}
    </ScrollView>
  </SafeAreaView>
);

export const Card = ({ children, selected, onPress }) => (
  <Pressable
    onPress={onPress}
    disabled={!onPress}
    style={[s.card, selected && s.selected]}
  >
    {children}
  </Pressable>
);

export const Button = ({ label, onPress }) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [
      s.button,
      pressed && { opacity: 0.7 }
    ]}
  >
    <Text style={s.buttonText}>{label}</Text>
  </Pressable>
);

export const Field = (props) => (
  <TextInput
    placeholderTextColor={C.grey}
    style={s.input}
    {...props}
  />
);

export const Badge = ({ level }) => (
  <View style={s.badge}>
    <View
      style={[
        s.dot,
        { backgroundColor: C[level] }
      ]}
    />
    <Text style={s.sub}>{level} traffic</Text>
  </View>
);

export const s = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: C.white
  },
  body: {
    padding: 16,
    gap: 12
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: C.red
  },
  heading: {
    fontSize: 16,
    fontWeight: '700',
    color: C.text
  },
  sub: {
    color: C.grey
  },
  card: {
    backgroundColor: C.white,
    borderRadius: 16,
    padding: 14,
    gap: 6,
    borderWidth: 2,
    borderColor: C.pink,
    elevation: 2
  },
  selected: {
    borderColor: C.red,
    backgroundColor: C.pink
  },
  button: {
    backgroundColor: C.red,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center'
  },
  buttonText: {
    color: C.white,
    fontWeight: '700'
  },
  input: {
    borderWidth: 1,
    borderColor: C.pink,
    borderRadius: 14,
    padding: 12,
    color: C.text
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5
  }
});