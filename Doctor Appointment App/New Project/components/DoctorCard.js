import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function DoctorCard({ doctor, onBook }) {
  return (
    <View style={styles.card}>
      <View style={styles.imagePlaceholder} />
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{doctor.name}</Text>
        <Text style={styles.specialty}>{doctor.specialty}</Text>
        <Text style={styles.rating}>Rating: {doctor.rating}</Text>
      </View>
      <TouchableOpacity style={styles.bookButton} onPress={onBook}>
        <Text style={styles.bookButtonText}>Book</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E6ECFF',
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  imagePlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#E8EEFF',
    marginRight: 12,
  },
  infoContainer: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  specialty: {
    fontSize: 14,
    color: '#636363',
    marginTop: 3,
  },
  rating: {
    fontSize: 13,
    color: '#1F6BFF',
    marginTop: 6,
    fontWeight: '500',
  },
  bookButton: {
    backgroundColor: '#1F6BFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
