// app/story.tsx
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import TreeAnimation from '../components/TreeAnimation';
import { useAppContext } from '../lib/context';

const narrative = [
  { id: 1, text: "Welcome, gardener. Long ago these seeds were scattered by a traveling wind." },
  { id: 2, text: "Each focus session you complete helps your grove remember its shape." },
  { id: 3, text: "Tend to one tree at a time and watch the forest return." },
];

export default function StoryPage() {
  const { trees } = useAppContext();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.title}>Story Mode</Text>
      <Text style={styles.lead}>A short narrative to encourage focus and care.</Text>

      {narrative.map((p) => (
        <View key={p.id} style={styles.paragraph}>
          <Text style={styles.parText}>{p.text}</Text>
        </View>
      ))}

      <Text style={[styles.title, { marginTop: 16 }]}>Your Grove Scenes</Text>
      <View style={styles.grove}>
        {trees.length === 0 ? (
          <Text style={{ color: '#ddd' }}>No trees yet — plant seeds in the Forest tab.</Text>
        ) : (
          trees.map((t) => (
            <View key={t.id} style={styles.scene}>
              <TreeAnimation tree={t} size={96} />
              <Text style={{ color: '#fff', marginTop: 6 }}>{t.name}</Text>
            </View>
          ))
        )}
      </View>
      <TouchableOpacity style={styles.continueBtn}>
        <Text style={{ color: '#fff' }}>Continue the Tale</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 22, fontWeight: '700', color: '#fff', marginBottom: 6 },
  lead: { color: '#d6eacd', marginBottom: 12 },
  paragraph: { marginBottom: 8, backgroundColor: 'rgba(255,255,255,0.02)', padding: 12, borderRadius: 10 },
  parText: { color: '#fff' },
  grove: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 8 },
  scene: { width: 120, alignItems: 'center', margin: 8 },
  continueBtn: {
    marginTop: 18,
    backgroundColor: '#2ecc71',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
});
