// components/ForestBackground.tsx
import React from 'react';
import { StyleSheet, View } from 'react-native';

const bgGradient = require('../assets/forest-bg.png'); // optional background image if you have one

const ForestBackground: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // If you don't have a bg image, just use gradient colors
  return (
    <View style={styles.container}>
      {/* optionally use ImageBackground if you have an artwork */}
      {/* <ImageBackground source={bgGradient} style={styles.container}>{children}</ImageBackground> */}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071019',
    // subtle gradient-ish feel via background
    // You can swap for an ImageBackground with your art
  },
});

export default ForestBackground;
