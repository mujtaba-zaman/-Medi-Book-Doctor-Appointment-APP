import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const dates = [
  { day: 'MON', date: '14' },
  { day: 'TUE', date: '15' },
  { day: 'WED', date: '16' },
  { day: 'THU', date: '17' },
];
const timeSlots = ['09:00 AM', '10:30 AM', '11:00 AM', '01:30 PM', '03:00 PM', '04:30 PM'];
const consultationTypes = ['In Clinic', 'Upload Medical Report'];

export default function BookingScreen({ route, navigation, onCreateAppointment }) {
  const doctor = route?.params?.doctor;
  const [selectedDate, setSelectedDate] = useState('14');
  const [selectedTime, setSelectedTime] = useState('10:30 AM');
  const [selectedType, setSelectedType] = useState(consultationTypes[0]);

  const handleConfirm = async () => {
    await onCreateAppointment({
      doctorId: doctor?.id || '',
      doctorName: doctor?.name || 'Dr. Name',
      date: `Oct ${selectedDate}, 2024`,
      time: selectedTime,
      consultationType: selectedType,
      reason: 'Booked from MediBook.',
      specialty: doctor?.specialty || 'Consultation',
    });
    navigation.navigate('Appointments');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.doctorCard}>
        <View style={styles.imagePlaceholder} />
        <View>
          <Text style={styles.doctorName}>{doctor?.name || 'Dr. Name'}</Text>
          <Text style={styles.doctorSpec}>{doctor?.specialty || 'Specialty'}</Text>
          <View style={styles.expRow}>
            <MaterialIcons name="medical-services" size={15} color="#1F6BFF" />
            <Text style={styles.expText}>{doctor?.experience || '12 years experience'}</Text>
          </View>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Select Date</Text>
        <Text style={styles.monthText}>October 2024</Text>
      </View>
      <View style={styles.rowWrap}>
        {dates.map((date) => (
          <TouchableOpacity
            key={date.date}
            style={[styles.dayCard, selectedDate === date.date && styles.dayCardActive]}
            onPress={() => setSelectedDate(date.date)}
          >
            <Text style={[styles.dayText, selectedDate === date.date && styles.dayTextActive]}>{date.day}</Text>
            <Text style={[styles.dateText, selectedDate === date.date && styles.dateTextActive]}>
              {date.date}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Available Time Slots</Text>
      <View style={styles.rowWrap}>
        {timeSlots.map((slot) => (
          <TouchableOpacity
            key={slot}
            style={[styles.slotChip, selectedTime === slot && styles.slotChipActive]}
            onPress={() => setSelectedTime(slot)}
          >
            <Text style={[styles.slotText, selectedTime === slot && styles.slotTextActive]}>
              {slot}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Consultation Type</Text>
      <View style={styles.typeRow}>
      {consultationTypes.map((item, index) => (
        <TouchableOpacity
          key={item}
          style={[styles.typeButton, selectedType === item && styles.typeButtonActive, index === 0 && styles.firstType]}
          onPress={() => setSelectedType(item)}
        >
          <MaterialIcons
            name={index === 0 ? 'location-on' : 'upload-file'}
            size={20}
            color={selectedType === item ? '#1F6BFF' : '#667085'}
          />
          <Text style={[styles.typeText, selectedType === item && styles.typeTextActive]}>{item}</Text>
        </TouchableOpacity>
      ))}
      </View>

      <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
        <Text style={styles.confirmButtonText}>Confirm Appointment</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 16,
    paddingBottom: 22,
  },
  doctorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7FAFF',
    borderColor: '#E2EAFF',
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
  },
  imagePlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#DCE8FF',
    marginRight: 12,
  },
  doctorName: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1C1C1C',
  },
  doctorSpec: {
    color: '#666',
    marginTop: 3,
  },
  expRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  expText: {
    marginLeft: 6,
    color: '#2D2D2D',
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F1F1F',
  },
  monthText: {
    fontSize: 17,
    color: '#2D8BE8',
    fontWeight: '600',
  },
  rowWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 18,
  },
  dayCard: {
    width: 74,
    borderWidth: 1,
    borderColor: '#E4E8F0',
    borderRadius: 14,
    marginRight: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  dayCardActive: {
    backgroundColor: '#1F86F7',
    borderColor: '#1F86F7',
  },
  dayText: {
    color: '#4D4D4D',
    fontSize: 12,
    fontWeight: '600',
  },
  dayTextActive: {
    color: '#FFFFFF',
  },
  dateText: {
    marginTop: 4,
    fontSize: 20,
    color: '#202020',
    fontWeight: '700',
  },
  dateTextActive: {
    color: '#FFFFFF',
  },
  slotChip: {
    borderWidth: 1,
    borderColor: '#E4E8F0',
    borderRadius: 10,
    paddingVertical: 11,
    paddingHorizontal: 16,
    marginRight: 8,
    marginBottom: 8,
    minWidth: '31%',
    alignItems: 'center',
  },
  slotChipActive: {
    backgroundColor: '#E5F3FF',
    borderColor: '#BBDEFF',
  },
  slotText: {
    color: '#101828',
    fontWeight: '500',
  },
  slotTextActive: {
    color: '#2084F3',
    fontWeight: '700',
  },
  typeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  typeButton: {
    width: '48%',
    borderWidth: 1,
    borderColor: '#E4E8F0',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 14,
    marginBottom: 10,
    alignItems: 'center',
  },
  firstType: {
    marginRight: 8,
  },
  typeButtonActive: {
    backgroundColor: '#EEF5FF',
    borderColor: '#1F6BFF',
  },
  typeText: {
    color: '#3D3D3D',
    fontWeight: '500',
    marginTop: 8,
  },
  typeTextActive: {
    color: '#1F6BFF',
  },
  confirmButton: {
    backgroundColor: '#1F6BFF',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 24,
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
