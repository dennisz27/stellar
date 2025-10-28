// app/index.tsx
import React, { useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import TreeAnimation from '../components/TreeAnimation';
import { useAppContext } from '../lib/context';

export default function ForestPage() {
  const { trees, plantSeed, waterTree } = useAppContext();
  const [selected, setSelected] = useState<string | null>(null);

  async function handlePlant() {
    await plantSeed();
    Alert.alert('Planted!', 'A new seed has been planted in your garden 🌱');
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Forest</Text>
        <TouchableOpacity onPress={handlePlant} style={styles.plantBtn}>
          <Text style={{ color: '#fff' }}>Plant Seed</Text>
        </TouchableOpacity>
      </View>

      {trees.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Your garden is empty. Plant a seed to get started 🌱</Text>
        </View>
      ) : (
        <FlatList
          data={trees}
          keyExtractor={(it) => it.id}
          contentContainerStyle={{ paddingBottom: 120 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => setSelected(item.id === selected ? null : item.id)}
              style={styles.card}
            >
              <View style={styles.treeRow}>
                <TreeAnimation tree={item} size={90} />
                <View style={{ marginLeft: 12, flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.meta}>
                    Stage: {item.stage} • Growth: {Math.round(item.growth)}%
                  </Text>
                  <View style={{ flexDirection: 'row', marginTop: 8 }}>
                    <TouchableOpacity
                      onPress={() => waterTree(item.id)}
                      style={[styles.smallBtn, { backgroundColor: '#4CAF50' }]}
                    >
                      <Text style={{ color: '#fff' }}>Water</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() =>
                        Alert.alert('Inspect', `XP: ${item.xp}\nPlanted: ${new Date(item.plantedAt).toLocaleDateString()}`)
                      }
                      style={[styles.smallBtn, { marginLeft: 8 }]}
                    >
                      <Text style={{ color: '#fff' }}>Inspect</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              {selected === item.id && (
                <View style={styles.expanded}>
                  <Text>Last watered: {item.lastWateredAt ? new Date(item.lastWateredAt).toLocaleString() : 'Never'}</Text>
                </View>
              )}
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 24, fontWeight: '700', color: '#fff' },
  plantBtn: {
    backgroundColor: '#2ecc71',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: '#ddd', textAlign: 'center', maxWidth: 320 },
  card: { backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: 12, marginBottom: 12 },
  treeRow: { flexDirection: 'row', alignItems: 'center' },
  name: { color: '#fff', fontSize: 18, fontWeight: '600' },
  meta: { color: '#cfe9d0', marginTop: 4 },
  smallBtn: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 8 },
  expanded: { marginTop: 8, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.03)', paddingTop: 8 },
});
