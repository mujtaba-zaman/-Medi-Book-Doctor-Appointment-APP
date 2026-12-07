import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.logoBox}>
        <Text style={styles.logoPulse}>~</Text>
        <Text style={styles.logoText}>MediBook</Text>
      </View>

      <Text style={styles.title}>MediBook</Text>
      <Text style={styles.subtitle}>YOUR CLINICAL SANCTUARY</Text>

      <View style={styles.progressTrack}>
        <View style={styles.progressFill} />
      </View>
      <View style={styles.dotRow}>
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>

      <View style={styles.footerRow}>
        <Text style={styles.footerShield}>◌</Text>
        <Text style={styles.footerText}>Secure Clinical Environment</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  logoBox: {
    width: 110,
    height: 110,
    backgroundColor: '#1398D6',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoPulse: {
    color: '#FFFFFF',
    fontSize: 24,
    marginBottom: -4,
  },
  logoText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  title: {
    marginTop: 34,
    fontSize: 48,
    color: '#0C5EDB',
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 12,
    letterSpacing: 2.2,
    color: '#1F2937',
    fontWeight: '600',
  },
  progressTrack: {
    width: 210,
    height: 6,
    borderRadius: 999,
    backgroundColor: '#E6EAF2',
    marginTop: 68,
    overflow: 'hidden',
  },
  progressFill: {
    width: '33%',
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#0C5EDB',
  },
  dotRow: {
    flexDirection: 'row',
    marginTop: 10,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#BBD0F7',
    marginHorizontal: 3,
  },
  dotActive: {
    backgroundColor: '#0C5EDB',
  },
  footerRow: {
    position: 'absolute',
    bottom: 42,
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerShield: {
    color: '#9CA3AF',
    marginRight: 8,
    fontSize: 10,
  },
  footerText: {
    color: '#A0A6B0',
    fontSize: 12,
  },
});
