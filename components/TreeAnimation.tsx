// components/TreeAnimation.tsx
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import type { Tree } from '../lib/context';

const seedImg = require('../assets/seed.png');
const sproutImg = require('../assets/sprout.png');
const treeImg = require('../assets/tree.png');
const glowImg = require('../assets/glow.png');

export default function TreeAnimation({ tree, size = 120 }: { tree: Tree; size?: number }) {
  const scale = useRef(new Animated.Value(1)).current;
  const glowOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(scale, { toValue: 1.02, duration: 1200, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 0.98, duration: 1200, useNativeDriver: true }),
    ]).start(() => {
      // loop
      Animated.loop(
        Animated.sequence([
          Animated.timing(scale, { toValue: 1.02, duration: 1200, useNativeDriver: true }),
          Animated.timing(scale, { toValue: 0.98, duration: 1200, useNativeDriver: true }),
        ])
      ).start();
    });

    // glow pulse for mostly green/grown trees
    if (tree.stage === 'tree') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowOpacity, { toValue: 1, duration: 1200, useNativeDriver: true }),
          Animated.timing(glowOpacity, { toValue: 0.15, duration: 1200, useNativeDriver: true }),
        ])
      ).start();
    } else {
      glowOpacity.setValue(0.15);
    }
  }, [tree.stage]);

  function pickImg() {
    if (tree.stage === 'seed') return seedImg;
    if (tree.stage === 'sprout') return sproutImg;
    return treeImg;
  }

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.Image
        source={pickImg()}
        style={[
          { width: size * 0.9, height: size * 0.9, resizeMode: 'contain' },
          { transform: [{ scale }] },
        ]}
      />
      <Animated.Image
        source={glowImg}
        style={[
          StyleSheet.absoluteFill,
          {
            width: size,
            height: size,
            resizeMode: 'contain',
            opacity: glowOpacity,
            tintColor: tree.stage === 'tree' ? 'rgba(46,204,113,0.85)' : 'rgba(255,255,255,0.02)',
          },
        ]}
      />
    </View>
  );
}
