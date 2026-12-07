import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import AppLogo from '../../components/AppLogo';

export default function AppointmentDetailScreen({ route }) {
  const appointment = route?.params?.appointment;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.topBar}>
        <AppLogo size={24} textSize={18} />
      </View>

      <Text style={styles.title}>Appointment Details</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Doctor</Text>
        <Text style={styles.value}>{appointment?.doctorName || '-'}</Text>

        <Text style={styles.label}>Specialty</Text>
        <Text style={styles.value}>{appointment?.specialty || 'General Consultation'}</Text>

        <Text style={styles.label}>Date & Time</Text>
        <Text style={styles.value}>
          {appointment?.date || '-'} - {appointment?.time || '-'}
        </Text>

        <Text style={styles.label}>Consultation Type</Text>
        <Text style={styles.value}>{appointment?.consultationType || 'In Clinic'}</Text>

        <View style={styles.statusRow}>
          <MaterialIcons name="verified" size={18} color="#1F6BFF" />
          <Text style={styles.statusText}>{appointment?.status || 'Pending'}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB' },
  content: { padding: 16, paddingBottom: 24 },
  topBar: { marginBottom: 14 },
  title: { fontSize: 26, fontWeight: '700', color: '#111827', marginBottom: 12 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5EAF4',
    padding: 14,
  },
  label: { marginTop: 10, color: '#667085', fontSize: 13, fontWeight: '600' },
  value: { marginTop: 3, color: '#111827', fontSize: 17, fontWeight: '600' },
  statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
  statusText: { marginLeft: 6, color: '#1F6BFF', fontWeight: '700' },
});
