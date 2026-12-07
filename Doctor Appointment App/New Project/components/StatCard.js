import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StatCard({ label, value }) {
  return (
    <View style={styles.card}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#F6F9FF',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2EAFF',
  },
  value: {
    fontSize: 24,
    color: '#1F6BFF',
    fontWeight: '700',
  },
  label: {
    fontSize: 13,
    color: '#575757',
    marginTop: 5,
    textAlign: 'center',
  },
});
