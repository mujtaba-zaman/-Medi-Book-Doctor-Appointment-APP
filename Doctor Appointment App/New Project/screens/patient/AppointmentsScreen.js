import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../../components/AppLogo';

export default function AppointmentsScreen({ appointments, navigation }) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.logoRow}>
          <AppLogo size={24} textSize={18} />
        </View>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Appointments</Text>
          <Text style={styles.subtitle}>Manage your upcoming clinical visits and consultations.</Text>
        </View>
        <View style={styles.avatar} />
      </View>

      <View style={styles.statCard}>
        <Text style={styles.statLabel}>TOTAL SCHEDULED</Text>
        <Text style={styles.statValue}>08</Text>
      </View>
      <View style={styles.statCard}>
        <Text style={styles.statLabel}>NEXT VISIT</Text>
        <Text style={styles.statMain}>Tomorrow</Text>
      </View>
      <View style={styles.statCard}>
        <Text style={styles.statLabel}>ACTIVE STATUS</Text>
        <Text style={styles.statHint}>Clinical Sanctuary</Text>
      </View>

      {appointments.map((item) => (
        <View key={item.id} style={styles.appointmentCard}>
          <View style={styles.row}>
            <View style={styles.smallImage} />
            <View>
              <Text style={styles.docName}>{item.doctorName}</Text>
              <Text style={styles.docSpec}>Cardiology Specialist</Text>
            </View>
          </View>

          <Text style={styles.metaLabel}>DATE & TIME</Text>
          <View style={styles.row}>
            <MaterialIcons name="event" size={16} color="#6D6D6D" />
            <Text style={styles.metaText}>
              {' '}
              {item.date} - {item.time}
            </Text>
          </View>

          <View style={styles.bottomRow}>
            <View>
              <Text style={styles.metaLabel}>STATUS</Text>
              <Text
                style={[
                  styles.statusText,
                  item.status === 'Approved' && styles.approved,
                  item.status === 'Rejected' && styles.rejected,
                ]}
              >
                {item.status.toUpperCase()}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.detailButton}
              onPress={() => navigation.navigate('PatientAppointmentDetail', { appointment: item })}
            >
              <Text style={styles.detailButtonText}>View Details</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

        <View style={styles.bookCard}>
        <MaterialIcons name="add-circle" size={28} color="#1F6BFF" />
        <Text style={styles.bookTitle}>Need a new consultation?</Text>
        <Text style={styles.bookSubtitle}>
          Book your next visit with our top-rated specialists in under 2 minutes.
        </Text>
        <TouchableOpacity style={styles.bookButton}>
          <Text style={styles.bookButtonText}>Book Appointment</Text>
        </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 16,
    paddingBottom: 30,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  logoRow: {
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1C1C1C',
  },
  subtitle: {
    color: '#667085',
    marginTop: 4,
    maxWidth: 260,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#DCE8FF',
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2EAFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  statLabel: {
    fontSize: 11,
    color: '#7B7B7B',
    letterSpacing: 0.8,
    fontWeight: '600',
  },
  statValue: {
    marginTop: 6,
    fontSize: 32,
    color: '#1F6BFF',
    fontWeight: '700',
  },
  statMain: {
    marginTop: 6,
    fontSize: 30,
    color: '#1A1A1A',
    fontWeight: '600',
  },
  statHint: {
    marginTop: 6,
    fontSize: 17,
    color: '#344054',
  },
  appointmentCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4EAF5',
    borderRadius: 14,
    padding: 12,
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  smallImage: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#DCE8FF',
    marginRight: 10,
  },
  docName: {
    fontSize: 19,
    fontWeight: '700',
    color: '#101828',
  },
  docSpec: {
    color: '#667085',
    marginTop: 2,
  },
  metaLabel: {
    color: '#98A2B3',
    fontSize: 11,
    letterSpacing: 0.8,
    marginTop: 10,
    marginBottom: 3,
    fontWeight: '600',
  },
  metaText: {
    color: '#344054',
    fontSize: 14,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  statusText: {
    fontWeight: '700',
    color: '#F59E0B',
    fontSize: 12,
  },
  approved: {
    color: '#2563EB',
  },
  rejected: {
    color: '#DC2626',
  },
  detailButton: {
    borderWidth: 1,
    borderColor: '#E4EAF5',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  detailButtonText: {
    fontSize: 12,
    color: '#344054',
    fontWeight: '600',
  },
  bookCard: {
    backgroundColor: '#EEF4FF',
    borderWidth: 1,
    borderColor: '#E1EAFE',
    borderRadius: 16,
    padding: 16,
    marginTop: 14,
    alignItems: 'center',
  },
  bookTitle: {
    marginTop: 8,
    fontSize: 20,
    fontWeight: '700',
    color: '#101828',
  },
  bookSubtitle: {
    marginTop: 6,
    textAlign: 'center',
    color: '#667085',
  },
  bookButton: {
    backgroundColor: '#1F6BFF',
    borderRadius: 10,
    paddingVertical: 11,
    paddingHorizontal: 20,
    marginTop: 12,
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
