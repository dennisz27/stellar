// app/profile.tsx
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import TreeAnimation from '../components/TreeAnimation';
import { useAppContext } from '../lib/context';

export default function ProfilePage() {
  const { trees, resetAll } = useAppContext();

  const totalXP = trees.reduce((s, t) => s + t.xp, 0);
  const totalTrees = trees.length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.card}>
        <Text style={styles.stat}>Total Trees</Text>
        <Text style={styles.value}>{totalTrees}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.stat}>Total XP</Text>
        <Text style={styles.value}>{totalXP}</Text>
      </View>

      <Text style={[styles.title, { marginTop: 16 }]}>Growth History</Text>
      {trees.length === 0 ? (
        <Text style={{ color: '#ddd', marginTop: 8 }}>No history yet — plant and grow trees to build your profile.</Text>
      ) : (
        <FlatList
          data={trees}
          keyExtractor={(t) => t.id}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <TreeAnimation tree={item} size={56} />
              <View style={{ marginLeft: 12 }}>
                <Text style={{ color: '#fff' }}>{item.name}</Text>
                <Text style={{ color: '#cfe9d0' }}>XP: {item.xp} • {item.stage}</Text>
              </View>
            </View>
          )}
        />
      )}

      <TouchableOpacity onPress={resetAll} style={styles.resetBtn}>
        <Text style={{ color: '#fff' }}>Reset Progress</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', color: '#fff', marginBottom: 8 },
  card: { backgroundColor: 'rgba(255,255,255,0.03)', padding: 12, borderRadius: 10, marginBottom: 8 },
  stat: { color: '#cfe9d0' },
  value: { color: '#fff', fontSize: 20, fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', marginVertical: 8 },
  resetBtn: { marginTop: 12, backgroundColor: '#E74C3C', paddingVertical: 12, alignItems: 'center', borderRadius: 10 },
});
