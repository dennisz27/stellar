// components/FocusButton.tsx
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function FocusButton({
  running,
  onStart,
  onStartShort,
  onCancel,
}: {
  running: boolean;
  onStart: () => void;
  onStartShort: () => void;
  onCancel: () => void;
}) {
  if (running) {
    return (
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <TouchableOpacity onPress={onCancel} style={[styles.btn, { backgroundColor: '#E74C3C' }]}>
          <Text style={styles.btnText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flexDirection: 'row', gap: 12 }}>
      <TouchableOpacity onPress={onStartShort} style={styles.btn}>
        <Text style={styles.btnText}>5 min</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onStart} style={[styles.btn, { backgroundColor: '#2ecc71' }]}>
        <Text style={styles.btnText}>Start Focus</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 12,
    minWidth: 110,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: '700' },
});
