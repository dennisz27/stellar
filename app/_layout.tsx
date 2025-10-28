// app/_layout.tsx
import { Ionicons } from '@expo/vector-icons';
import { Link, Slot, useSegments } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ForestBackground from '../components/ForestBackground';
import { AppProvider } from '../lib/context';

export default function Layout() {
  return (
    <AppProvider>
      <ForestBackground>
        <SafeAreaView style={styles.safe}>
          <Slot />
          <BottomNav />
        </SafeAreaView>
      </ForestBackground>
    </AppProvider>
  );
}

function BottomNav() {
  const segments = useSegments();
  const active = segments[0] ?? 'index';

  return (
    <View style={styles.nav}>
      <NavItem to="/" label="Forest" icon="leaf" active={active === 'index'} />
      <NavItem to="/focus" label="Focus" icon="timer" active={active === 'focus'} />
      <NavItem to="/story" label="Story" icon="book" active={active === 'story'} />
      <NavItem to="/profile" label="Profile" icon="person" active={active === 'profile'} />
    </View>
  );
}

function NavItem({ to, label, icon, active }: { to: string; label: string; icon: string; active: boolean }) {
  return (
    <Link href={to} asChild>
      <TouchableOpacity style={styles.item}>
        <Ionicons name={icon as any} size={20} color={active ? '#2ecc71' : '#ddd'} />
        <Text style={[styles.itemText, active && { color: '#2ecc71' }]}>{label}</Text>
      </TouchableOpacity>
    </Link>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  nav: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 18,
    height: 64,
    backgroundColor: 'rgba(12,14,20,0.6)',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  item: { alignItems: 'center' },
  itemText: { fontSize: 12, color: '#ddd', marginTop: 4 },
});
