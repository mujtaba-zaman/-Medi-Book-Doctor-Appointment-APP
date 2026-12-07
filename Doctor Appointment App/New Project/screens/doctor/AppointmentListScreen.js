import React from 'react';
import { ScrollView, Text, StyleSheet, TouchableOpacity, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../../components/AppLogo';

const statusStyles = {
  Pending: { text: '#4F46E5', bg: '#EEF2FF' },
  Approved: { text: '#2563EB', bg: '#EAF2FF' },
  Rejected: { text: '#DC2626', bg: '#FEECEC' },
};

export default function AppointmentListScreen({ appointments, navigation, onUpdateAppointmentStatus }) {
  const pendingCount = appointments.filter((item) => item.status === 'Pending').length;
  const approvedCount = appointments.filter((item) => item.status === 'Approved').length;
  const rejectedCount = appointments.filter((item) => item.status === 'Rejected').length;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <AppLogo size={24} textSize={18} />
          <MaterialIcons name="notifications" size={20} color="#1F6BFF" />
        </View>

      <Text style={styles.title}>Appointments</Text>
      <Text style={styles.subtitle}>Manage your patient schedule and consultation requests.</Text>
      <Text style={styles.todayText}>Today, Oct 15, 2024</Text>

      <View style={[styles.statCard, styles.pendingCard]}>
        <Text style={styles.statLabel}>Pending Approval</Text>
        <Text style={styles.statValue}>{String(pendingCount).padStart(2, '0')}</Text>
      </View>
      <View style={styles.statCard}>
        <Text style={styles.statLabel}>Confirmed Today</Text>
        <Text style={styles.statValue}>{String(approvedCount).padStart(2, '0')}</Text>
      </View>
      <View style={[styles.statCard, styles.cancelledCard]}>
        <Text style={styles.statLabel}>Cancelled</Text>
        <Text style={styles.statValue}>{String(rejectedCount).padStart(2, '0')}</Text>
      </View>

      <View style={styles.recentRow}>
        <Text style={styles.recentTitle}>Recent Requests</Text>
      </View>
      {appointments.map((item) => (
        <View key={item.id} style={styles.requestCard}>
          <TouchableOpacity
            onPress={() => navigation.navigate('DoctorAppointmentDetail', { appointment: item })}
            activeOpacity={0.9}
          >
          <View style={styles.cardHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{item.patientName?.slice(0, 2).toUpperCase() || 'PT'}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.patientName}>{item.patientName}</Text>
              <Text style={styles.patientSub}>{item.specialty || 'Consultation'}</Text>
            </View>
            <View
              style={[
                styles.badge,
                { backgroundColor: statusStyles[item.status]?.bg || '#EEF2FF' },
              ]}
            >
              <Text style={[styles.badgeText, { color: statusStyles[item.status]?.text || '#4F46E5' }]}>
                {item.status.toUpperCase()}
              </Text>
            </View>
          </View>

          <View style={styles.metaRow}>
            <MaterialIcons name="event" size={14} color="#667085" />
            <Text style={styles.metaText}>{item.date}</Text>
            <MaterialIcons name="schedule" size={14} color="#667085" style={{ marginLeft: 10 }} />
            <Text style={styles.metaText}>{item.time}</Text>
          </View>
          </TouchableOpacity>

          {item.status === 'Pending' ? (
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.acceptBtn}
                onPress={() => onUpdateAppointmentStatus(item.id, 'Approved')}
              >
                <Text style={styles.acceptText}>Accept</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.rejectBtn}
                onPress={() => onUpdateAppointmentStatus(item.id, 'Rejected')}
              >
                <Text style={styles.rejectText}>Reject</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.messageBtn}>
              <Text style={styles.messageText}>
                {item.status === 'Approved' ? 'Send Message' : 'Reason: Doctor unavailable on this date'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      ))}

        {appointments.length === 0 && (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>No requests found.</Text>
        </View>
        )}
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
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 38,
    fontWeight: '700',
    color: '#1C1C1C',
  },
  subtitle: {
    color: '#667085',
    marginTop: 4,
    marginBottom: 8,
  },
  todayText: {
    color: '#667085',
    fontSize: 12,
    marginBottom: 14,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8ECF7',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  pendingCard: {
    backgroundColor: '#EEF1FF',
  },
  cancelledCard: {
    backgroundColor: '#F8F9FB',
  },
  statLabel: {
    color: '#667085',
    fontSize: 12,
  },
  statValue: {
    color: '#101828',
    fontSize: 34,
    fontWeight: '700',
    marginTop: 4,
  },
  recentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  recentTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#101828',
  },
  requestCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8ECF7',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#E8EEFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: '#365ECF',
    fontWeight: '700',
  },
  patientName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  patientSub: {
    marginTop: 1,
    color: '#667085',
    fontSize: 12,
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  metaRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    color: '#475467',
    fontSize: 12,
    marginLeft: 4,
  },
  actionRow: {
    marginTop: 10,
    flexDirection: 'row',
  },
  acceptBtn: {
    backgroundColor: '#0C5EDB',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 8,
  },
  rejectBtn: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  acceptText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  rejectText: {
    color: '#111827',
    fontWeight: '700',
  },
  messageBtn: {
    marginTop: 10,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  messageText: {
    color: '#4B5563',
    fontSize: 12,
  },
  emptyBox: {
    borderWidth: 1,
    borderColor: '#E2EAFF',
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
    marginTop: 12,
  },
  emptyText: {
    color: '#6D6D6D',
  },
});
