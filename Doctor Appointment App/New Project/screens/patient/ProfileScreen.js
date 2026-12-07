import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../../components/AppLogo';

export default function ProfileScreen({ onLogout, profile, onEditProfile }) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <AppLogo size={24} textSize={18} />
        </View>
      <View style={styles.avatar} />
      <Text style={styles.name}>{profile.name}</Text>
      <Text style={styles.email}>{profile.email}</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>MEDICAL INFORMATION</Text>
        <View style={styles.infoRow}>
          <View style={styles.iconBox}>
            <MaterialIcons name="work" size={18} color="#1F6BFF" />
          </View>
          <View>
            <Text style={styles.infoLabel}>AGE</Text>
            <Text style={styles.infoValue}>{profile.age} Years</Text>
          </View>
        </View>
        <View style={styles.infoRow}>
          <View style={styles.iconBox}>
            <MaterialIcons name="phone" size={18} color="#1F6BFF" />
          </View>
          <View>
            <Text style={styles.infoLabel}>NUMBER</Text>
            <Text style={styles.infoValue}>{profile.phone}</Text>
          </View>
        </View>
        <View style={styles.infoRow}>
          <View style={styles.iconBox}>
            <MaterialIcons name="water-drop" size={18} color="#1F6BFF" />
          </View>
          <View>
            <Text style={styles.infoLabel}>BLOOD TYPE</Text>
            <Text style={styles.infoValue}>{profile.bloodType}</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitleEmergency}>EMERGENCY CONTACT</Text>
        <View style={styles.infoRow}>
          <View style={[styles.iconBox, styles.emergencyBox]}>
            <MaterialIcons name="contact-emergency" size={18} color="#C62828" />
          </View>
          <View>
            <Text style={styles.infoLabel}>EMERGENCY NUMBER</Text>
            <Text style={styles.infoValue}>{profile.emergencyContact}</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={styles.editButton}
        onPress={onEditProfile}
      >
        <MaterialIcons name="edit" size={18} color="#FFFFFF" />
        <Text style={styles.editButtonText}>Edit Profile</Text>
      </TouchableOpacity>

        <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
        <MaterialIcons name="logout" size={18} color="#1F2937" />
        <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F8',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
    alignItems: 'center',
  },
  topBar: {
    width: '100%',
    marginBottom: 8,
  },
  avatar: {
    width: 132,
    height: 132,
    borderRadius: 14,
    borderWidth: 3,
    borderColor: '#F0F2F8',
    backgroundColor: '#E4E7EF',
    marginBottom: 16,
    marginTop: 8,
  },
  name: {
    fontSize: 20,
    color: '#1D1D1D',
    fontWeight: '700',
  },
  email: {
    color: '#444C5C',
    marginTop: 2,
    marginBottom: 18,
    fontSize: 17,
  },
  card: {
    width: '100%',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderWidth: 1,
    borderColor: '#E4E7EF',
    marginBottom: 12,
  },
  cardTitle: {
    color: '#1E4EA1',
    fontWeight: '700',
    marginBottom: 10,
    fontSize: 18,
    letterSpacing: 0.6,
  },
  cardTitleEmergency: {
    color: '#A22323',
    fontWeight: '700',
    marginBottom: 10,
    fontSize: 18,
    letterSpacing: 0.6,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 6,
    backgroundColor: '#E7EFFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  emergencyBox: {
    backgroundColor: '#FBEAEA',
  },
  infoLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
  },
  infoValue: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '600',
    marginTop: 1,
  },
  editButton: {
    width: '100%',
    borderRadius: 10,
    backgroundColor: '#0C5EDB',
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    marginBottom: 10,
    flexDirection: 'row',
  },
  editButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    marginLeft: 8,
    fontSize: 16,
  },
  logoutButton: {
    width: '100%',
    borderRadius: 10,
    backgroundColor: '#EBEEF5',
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  logoutText: {
    color: '#1F2937',
    fontWeight: '700',
    marginLeft: 8,
    fontSize: 16,
  },
});
