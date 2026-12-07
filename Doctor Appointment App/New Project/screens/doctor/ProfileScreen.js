import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../../components/AppLogo';

export default function ProfileScreen({ onLogout, profile, navigation }) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <AppLogo size={24} textSize={18} />
          <MaterialIcons name="notifications" size={20} color="#1F6BFF" />
        </View>

      <View style={styles.avatarWrap}>
        <View style={styles.avatar} />
        <View style={styles.cameraBtn}>
          <MaterialIcons name="photo-camera" size={14} color="#FFFFFF" />
        </View>
      </View>

      <Text style={styles.name}>{profile.name}</Text>
      <Text style={styles.email}>{profile.email}</Text>

      <View style={styles.badgesRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{(profile.specialization || 'General').toUpperCase()}</Text>
        </View>
        <View style={styles.badge}><Text style={styles.badgeText}>VERIFIED</Text></View>
      </View>

      <TouchableOpacity style={styles.editButton} onPress={() => navigation.navigate('DoctorEditProfile')}>
        <MaterialIcons name="edit" size={17} color="#FFFFFF" />
        <Text style={styles.editText}>Edit Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
        <MaterialIcons name="logout" size={18} color="#111827" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

        <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.label}>EXPERIENCE</Text>
            <Text style={styles.value}>{profile.experience}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.label}>PATIENTS</Text>
            <Text style={styles.value}>1.2k+</Text>
          </View>
        </View>
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.label}>AGE</Text>
            <Text style={styles.value}>{profile.age}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.label}>PHONE</Text>
            <Text style={styles.value}>{profile.phone}</Text>
          </View>
        </View>
        <View style={styles.divider} />
        <Text style={styles.label}>ADDRESS</Text>
        <Text style={styles.value}>{profile.address}</Text>
        </View>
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
    paddingBottom: 32,
    alignItems: 'center',
  },
  topBar: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  avatarWrap: {
    marginTop: 8,
    marginBottom: 14,
  },
  avatar: {
    width: 126,
    height: 126,
    borderRadius: 14,
    backgroundColor: '#D9DEE6',
  },
  cameraBtn: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#0C5EDB',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  name: {
    fontSize: 42,
    color: '#1D1D1D',
    fontWeight: '700',
  },
  email: {
    color: '#707070',
    marginTop: 4,
    marginBottom: 12,
    fontSize: 17,
  },
  badgesRow: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  badge: {
    backgroundColor: '#E5EBFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    marginHorizontal: 4,
  },
  badgeText: {
    color: '#4B5D8D',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  editButton: {
    width: '100%',
    borderRadius: 12,
    backgroundColor: '#0C5EDB',
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginBottom: 12,
  },
  editText: {
    fontWeight: '700',
    color: '#FFFFFF',
    marginLeft: 8,
    fontSize: 16,
  },
  logoutButton: {
    width: '100%',
    backgroundColor: '#F1F4FF',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginBottom: 14,
  },
  logoutText: {
    color: '#111827',
    marginLeft: 8,
    fontWeight: '700',
    fontSize: 16,
  },
  infoCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E7EBF4',
    padding: 14,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  infoItem: {
    flex: 1,
  },
  label: {
    color: '#98A2B3',
    letterSpacing: 1,
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 4,
  },
  value: {
    color: '#111827',
    fontSize: 18,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: '#ECEFF5',
    marginBottom: 12,
  },
});
