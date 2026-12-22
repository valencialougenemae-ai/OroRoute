import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getTraffic } from '../services/trafficService';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);
const EMPTY = { roads: [], routes: [], alerts: [] };

export function AppProvider({ children }) {
  const [booting, setBooting] = useState(true);
  const [user, setUser] = useState(null);
  const [prefs, setPrefs] = useState({ traffic: true, closure: true });
  const [traffic, setTraffic] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [destination, setDestination] = useState('');
  const [routeId, setRouteId] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const u = await AsyncStorage.getItem('user');
        const s = await AsyncStorage.getItem('prefs');
        if (u) setUser(JSON.parse(u));
        if (s) setPrefs(JSON.parse(s));
      } catch (e) {
        console.warn(e);
      }
      setTimeout(() => setBooting(false), 1500);
    })();
  }, []);

  const refresh = async () => {
    setLoading(true);
    setTraffic(await getTraffic());
    setLoading(false);
  };

  useEffect(() => {
    if (user) refresh();
  }, [user?.email]);

  const login = (u) => {
    setUser(u);
    AsyncStorage.setItem('user', JSON.stringify(u));
  };

  const logout = () => {
    AsyncStorage.removeItem('user');
    setUser(null);
    setTraffic(EMPTY);
    setDestination('');
    setRouteId(null);
  };

  const togglePref = (key) => {
    const next = { ...prefs, [key]: !prefs[key] };
    setPrefs(next);
    AsyncStorage.setItem('prefs', JSON.stringify(next));
  };

  return (
    <Ctx.Provider value={{
      booting,
      user,
      login,
      logout,
      prefs,
      togglePref,
      ...traffic,
      loading,
      refresh,
      destination,
      setDestination,
      routeId,
      setRouteId
    }}>
      {children}
    </Ctx.Provider>
  );
}