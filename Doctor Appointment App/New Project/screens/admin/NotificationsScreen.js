import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View, Switch } from 'react-native';

export default function NotificationsScreen() {
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(false);
  const [appointmentAlerts, setAppointmentAlerts] = useState(true);

  const Item = ({ label, value, onChange }) => (
    <View style={styles.item}>
      <Text style={styles.label}>{label}</Text>
      <Switch value={value} onValueChange={onChange} />
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Notification Preferences</Text>
      <View style={styles.card}>
        <Item label="Push Notifications" value={pushEnabled} onChange={setPushEnabled} />
        <Item label="Email Alerts" value={emailEnabled} onChange={setEmailEnabled} />
        <Item label="SMS Updates" value={smsEnabled} onChange={setSmsEnabled} />
        <Item label="Appointment Alerts" value={appointmentAlerts} onChange={setAppointmentAlerts} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB' },
  content: { padding: 16 },
  title: { fontSize: 24, fontWeight: '700', color: '#111827', marginBottom: 12 },
  card: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#E4EAF4', borderRadius: 14, padding: 14 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F7',
  },
  label: { color: '#111827', fontSize: 15, fontWeight: '600' },
});
