import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../../components/AppLogo';

export default function ProfileScreen({ onLogout, profile, navigation }) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.accountRow}>
          <View>
            <Text style={styles.accountTitle}>Account</Text>
            <Text style={styles.accountSub}>MediBook Admin Portal</Text>
          </View>
          <AppLogo size={24} withText={false} />
        </View>

      <View style={styles.card}>
        <View style={styles.avatar} />
        <TouchableOpacity style={styles.uploadBtn}>
          <MaterialIcons name="photo-camera" size={13} color="#0C5EDB" />
          <Text style={styles.uploadText}>Upload Photo</Text>
        </TouchableOpacity>

        <Text style={styles.name}>{profile.name}</Text>
        <Text style={styles.email}>{profile.email}</Text>

        <View style={styles.pillRow}>
          <View style={styles.pill}>
            <Text style={styles.pillLabel}>ROLE</Text>
            <Text style={styles.pillValue}>Admin</Text>
          </View>
          <View style={styles.pill}>
            <Text style={styles.pillLabel}>AGE</Text>
            <Text style={styles.pillValue}>{profile.age}</Text>
          </View>
        </View>
        <View style={styles.contactBox}>
          <Text style={styles.contactText}>Phone: {profile.phone}</Text>
          <Text style={styles.contactText}>Address: {profile.address}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Settings & Privacy</Text>
      <TouchableOpacity style={styles.settingsItem} onPress={() => navigation.navigate('AdminSecurity')}>
        <MaterialIcons name="shield" size={20} color="#667085" />
        <Text style={styles.settingsText}>Password & Security</Text>
        <MaterialIcons name="chevron-right" size={20} color="#98A2B3" />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.settingsItem}
        onPress={() => navigation.navigate('AdminNotifications')}
      >
        <MaterialIcons name="notifications" size={20} color="#667085" />
        <Text style={styles.settingsText}>Notification Preferences</Text>
        <MaterialIcons name="chevron-right" size={20} color="#98A2B3" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.editButton} onPress={() => navigation.navigate('AdminEditProfile')}>
        <MaterialIcons name="edit" size={16} color="#FFFFFF" />
        <Text style={styles.editText}>Edit Profile</Text>
      </TouchableOpacity>

        <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
        <MaterialIcons name="logout" size={18} color="#9B1C1C" />
        <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  content: {
    padding: 16,
    paddingBottom: 30,
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  accountTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  accountSub: {
    marginTop: 2,
    color: '#344054',
    fontSize: 17,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E7ECF5',
    padding: 16,
    alignItems: 'center',
    marginBottom: 14,
  },
  avatar: {
    width: 94,
    height: 94,
    borderRadius: 12,
    backgroundColor: '#DCE8FF',
    borderWidth: 1,
    borderColor: '#BFD1F8',
  },
  uploadBtn: {
    marginTop: 12,
    borderRadius: 999,
    backgroundColor: '#EEF2FF',
    paddingVertical: 7,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  uploadText: {
    marginLeft: 6,
    color: '#0C5EDB',
    fontWeight: '600',
    fontSize: 13,
  },
  name: {
    marginTop: 14,
    fontSize: 37,
    fontWeight: '700',
    color: '#1D1D1D',
  },
  email: {
    color: '#4B5563',
    marginTop: 4,
    marginBottom: 14,
    fontSize: 17,
  },
  pillRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  pill: {
    width: '48%',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  pillLabel: {
    color: '#6B7280',
    fontSize: 11,
    letterSpacing: 1,
  },
  pillValue: {
    color: '#111827',
    fontSize: 28,
    fontWeight: '700',
    marginTop: 3,
  },
  contactBox: {
    marginTop: 12,
    width: '100%',
    backgroundColor: '#F8FAFD',
    borderRadius: 10,
    padding: 10,
  },
  contactText: {
    color: '#475467',
    fontSize: 13,
    marginBottom: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  settingsItem: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7ECF5',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  settingsText: {
    flex: 1,
    marginLeft: 10,
    color: '#111827',
    fontWeight: '600',
    fontSize: 16,
  },
  editButton: {
    marginTop: 14,
    backgroundColor: '#0C5EDB',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  logoutButton: {
    marginTop: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F3D4D4',
    alignItems: 'center',
    paddingVertical: 14,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  editText: {
    color: '#FFFFFF',
    marginLeft: 8,
    fontWeight: '700',
    fontSize: 16,
  },
  logoutText: {
    color: '#9B1C1C',
    marginLeft: 8,
    fontWeight: '700',
    fontSize: 16,
  },
});
