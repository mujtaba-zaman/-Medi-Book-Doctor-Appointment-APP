import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const statusColors = {
  Pending: '#FFA500',
  Approved: '#28A745',
  Rejected: '#E53935',
};

export default function AppointmentCard({ item, showPatient = false }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{showPatient ? item.patientName : item.doctorName}</Text>
      <Text style={styles.meta}>Date: {item.date}</Text>
      <Text style={styles.meta}>Time: {item.time}</Text>
      <Text style={[styles.status, { color: statusColors[item.status] || '#636363' }]}>
        Status: {item.status}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E6ECFF',
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 6,
  },
  meta: {
    fontSize: 14,
    color: '#5F5F5F',
    marginBottom: 3,
  },
  status: {
    fontSize: 14,
    marginTop: 6,
    fontWeight: '600',
  },
});
