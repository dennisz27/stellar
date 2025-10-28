// app/focus.tsx
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import FocusButton from '../components/FocusButton';
import TreeAnimation from '../components/TreeAnimation';
import { useAppContext } from '../lib/context';

export default function FocusPage() {
  const { trees, growTreeById } = useAppContext();
  const [activeTreeId, setActiveTreeId] = useState<string | null>(trees[0]?.id ?? null);
  const [timerRunning, setTimerRunning] = useState(false);
  const [remaining, setRemaining] = useState(25 * 60); // seconds default 25 minutes
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  function startFocus(durationSec = 25 * 60) {
    setRemaining(durationSec);
    setTimerRunning(true);
    let t = durationSec;
    intervalRef.current = setInterval(() => {
      t -= 1;
      setRemaining(t);
      if (t <= 0) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setTimerRunning(false);
        // reward growth to selected tree
        if (activeTreeId) growTreeById(activeTreeId, 18); // give 18 growth points
      }
    }, 1000) as unknown as number;
  }

  function cancel() {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setTimerRunning(false);
  }

  const activeTree = trees.find((t) => t.id === activeTreeId);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Focus</Text>
      <View style={styles.treeArea}>
        {activeTree ? (
          <TreeAnimation tree={activeTree} size={220} />
        ) : (
          <Text style={{ color: '#ddd' }}>Select or plant a tree in your forest first.</Text>
        )}
      </View>

      <View style={styles.controls}>
        <Text style={styles.timerText}>{formatTime(remaining)}</Text>
        <FocusButton
          running={timerRunning}
          onStart={() => startFocus(25 * 60)}
          onStartShort={() => startFocus(5 * 60)}
          onCancel={cancel}
        />
      </View>
    </View>
  );
}

function formatTime(s: number) {
  const m = Math.floor(Math.max(0, s) / 60)
    .toString()
    .padStart(2, '0');
  const sec = Math.floor(Math.max(0, s) % 60)
    .toString()
    .padStart(2, '0');
  return `${m}:${sec}`;
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, color: '#fff', fontWeight: '700', marginBottom: 8 },
  treeArea: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 300,
    marginVertical: 12,
  },
  controls: { alignItems: 'center' },
  timerText: { fontSize: 36, color: '#fff', fontWeight: '700', marginBottom: 12 },
});
