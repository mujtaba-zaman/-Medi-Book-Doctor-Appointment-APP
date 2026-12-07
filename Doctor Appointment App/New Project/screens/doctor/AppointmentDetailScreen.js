import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../../components/AppLogo';

export default function AppointmentDetailScreen({ route, navigation, onUpdateAppointmentStatus }) {
  const appointment = route?.params?.appointment;

  const handleAction = (status) => {
    onUpdateAppointmentStatus(appointment.id, status);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={22} color="#111827" />
        </TouchableOpacity>
        <AppLogo size={22} textSize={16} />
        <MaterialIcons name="more-vert" size={22} color="#6B7280" />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.kicker}>REQUEST DETAILS</Text>
        <Text style={styles.title}>Appointment Request</Text>

        <View style={styles.patientCard}>
          <View style={styles.patientIcon}>
            <MaterialIcons name="person" size={30} color="#1F6BFF" />
          </View>
          <View>
            <Text style={styles.patientName}>{appointment?.patientName || '-'}</Text>
            <View style={styles.consultChip}>
              <MaterialIcons name="medical-services" size={13} color="#4B5563" />
              <Text style={styles.consultText}>{(appointment?.consultationType || 'In Clinic').toUpperCase()}</Text>
            </View>
          </View>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <MaterialIcons name="event" size={20} color="#4F46E5" />
          </View>
          <Text style={styles.infoLabel}>PROPOSED DATE</Text>
          <Text style={styles.infoValue}>{appointment?.date || '-'}</Text>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <MaterialIcons name="schedule" size={20} color="#4F46E5" />
          </View>
          <Text style={styles.infoLabel}>TIME SLOT</Text>
          <Text style={styles.infoValue}>{appointment?.time || '-'}</Text>
        </View>

        <View style={styles.extraCard}>
          <Text style={styles.extraTitle}>Additional Information</Text>
          <Text style={styles.reasonLabel}>REASON FOR VISIT</Text>
          <View style={styles.reasonBox}>
            <Text style={styles.reasonText}>
              "{appointment?.reason || 'Follow-up for regular checkup and blood pressure monitoring.'}"
            </Text>
          </View>
        </View>
      </ScrollView>

      {appointment?.status === 'Pending' ? (
        <View style={styles.actions}>
          <TouchableOpacity style={styles.rejectButton} onPress={() => handleAction('Rejected')}>
            <Text style={styles.rejectText}>Reject</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.acceptButton} onPress={() => handleAction('Approved')}>
            <Text style={styles.acceptText}>Accept Appointment</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.statusFooter}>
          <Text style={styles.statusFooterText}>Current status: {appointment?.status}</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EAECEF',
  },
  content: {
    padding: 16,
    paddingBottom: 120,
  },
  kicker: {
    color: '#315AA6',
    letterSpacing: 2,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    color: '#1D1D1D',
    marginBottom: 14,
  },
  patientCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8ECF7',
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  patientIcon: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#E9F1FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  patientName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  consultChip: {
    marginTop: 6,
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
  },
  consultText: {
    marginLeft: 5,
    fontSize: 11,
    fontWeight: '700',
    color: '#374151',
  },
  infoCard: {
    backgroundColor: '#F1F3F8',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  infoIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  infoLabel: {
    color: '#6B7280',
    letterSpacing: 1,
    fontSize: 13,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 34,
    color: '#1E1E1E',
    fontWeight: '600',
  },
  extraCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8ECF7',
    padding: 14,
  },
  extraTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  reasonLabel: {
    color: '#6B7280',
    fontSize: 12,
    marginBottom: 8,
    letterSpacing: 0.6,
  },
  reasonBox: {
    borderLeftWidth: 3,
    borderLeftColor: '#1F6BFF',
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    padding: 12,
  },
  reasonText: {
    color: '#111827',
    fontStyle: 'italic',
    lineHeight: 22,
  },
  actions: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  acceptButton: {
    backgroundColor: '#0C5EDB',
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 12,
    flex: 1,
    marginLeft: 8,
  },
  rejectButton: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 12,
    width: 95,
  },
  acceptText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  rejectText: {
    color: '#111827',
    fontWeight: '600',
    fontSize: 16,
  },
  statusFooter: {
    padding: 14,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  statusFooterText: {
    textAlign: 'center',
    color: '#374151',
    fontWeight: '600',
  },
});
