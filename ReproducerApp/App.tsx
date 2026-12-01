import React, { useEffect, useState } from 'react';
import { Image, StatusBar, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

const source = require('./assets/test-pattern.png');

function App() {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const landscape = screenWidth > screenHeight;
  const [count, setCount] = useState(3);
  const [rotations, setRotations] = useState(0);
  useEffect(() => {
    setRotations(n => n + 1);
  }, [landscape]);
  useEffect(() => {
    if (rotations < 2) {
      return;
    }
    setCount(3);
    const timers = [5000, 7000, 9000, 11000].map((ms, i) =>
      setTimeout(() => setCount(i % 2 === 0 ? 2 : 3), ms),
    );
    return () => timers.forEach(clearTimeout);
  }, [rotations]);
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>A. Image with a border</Text>
      <Image source={source} resizeMode="cover" style={styles.bordered} />
      <Text style={[styles.title, styles.margin]}>B. {count} images, flex: 1 (count changes without animation)</Text>
      <View style={styles.row}>
        {Array.from({ length: count }, (_, index) => (
          <View key={index} style={styles.item}>
            <Image source={source} resizeMode="cover" style={styles.fill} />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black', justifyContent: 'center', paddingHorizontal: 16 },
  row: { flexDirection: 'row', gap: 8 },
  margin: { marginTop: 16 },
  title: { color: 'white', fontSize: 15, marginBottom: 8 },
  bordered: {
    width: 140,
    height: 140,
    borderRadius: 48,
    borderWidth: 12,
    borderTopColor: 'yellow',
    borderLeftColor: 'yellow',
    borderRightColor: 'orange',
    borderBottomColor: 'orange',
    backgroundColor: 'green',
    overflow: 'hidden',
  },
  item: { flex: 1, height: 90, backgroundColor: 'green', overflow: 'hidden' },
  fill: { width: '100%', height: '100%' },
});

export default App;
