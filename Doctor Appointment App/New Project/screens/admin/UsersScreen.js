import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../../components/AppLogo';

const doctorFilters = ['All', 'Full-time', 'Part-time', 'On Leave'];

function UserRow({ user, onDelete, isDoctor = false }) {
  return (
    <View style={styles.userRow}>
      <View style={styles.avatarBox}>
        <MaterialIcons name={isDoctor ? 'medical-services' : 'person'} size={20} color="#1F6BFF" />
      </View>
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userEmail}>
          {isDoctor ? `${user.specialty || 'General'} • ${user.workType || 'Full-time'}` : user.email}
        </Text>
      </View>
      <TouchableOpacity onPress={onDelete} style={styles.trashBtn}>
        <MaterialIcons name="delete" size={22} color="#374151" />
      </TouchableOpacity>
    </View>
  );
}

export default function UsersScreen({
  doctors,
  patients,
  onDeleteDoctor,
  onDeletePatient,
  onAddDoctor,
}) {
  const [activeTab, setActiveTab] = useState('doctors');
  const [search, setSearch] = useState('');
  const [workFilter, setWorkFilter] = useState('All');

  const baseList = activeTab === 'doctors' ? doctors : patients;
  const filtered = baseList
    .filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      (user.email || '').toLowerCase().includes(search.toLowerCase()),
    )
    .filter((user) => (activeTab !== 'doctors' || workFilter === 'All' ? true : user.workType === workFilter));

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.logoRow}>
          <AppLogo size={24} textSize={18} />
        </View>
      <Text style={styles.title}>User Directory</Text>
      <Text style={styles.subtitle}>Manage clinic staff and patient records.</Text>

      <TouchableOpacity style={styles.addButton} onPress={onAddDoctor}>
        <MaterialIcons name="person-add-alt-1" size={19} color="#FFFFFF" />
        <Text style={styles.addButtonText}>Add Doctor</Text>
      </TouchableOpacity>

      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'doctors' && styles.tabButtonActive]}
          onPress={() => setActiveTab('doctors')}
        >
          <Text style={[styles.tabText, activeTab === 'doctors' && styles.tabTextActive]}>Doctors</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'patients' && styles.tabButtonActive]}
          onPress={() => setActiveTab('patients')}
        >
          <Text style={[styles.tabText, activeTab === 'patients' && styles.tabTextActive]}>
            Patients
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchWrap}>
        <MaterialIcons name="search" size={20} color="#4B5563" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search users..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {activeTab === 'doctors' && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
          {doctorFilters.map((item) => (
            <TouchableOpacity
              key={item}
              style={[styles.filterChip, workFilter === item && styles.filterChipActive]}
              onPress={() => setWorkFilter(item)}
            >
              <Text style={[styles.filterText, workFilter === item && styles.filterTextActive]}>{item}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {filtered.map((user) => (
        <UserRow
          key={user.id}
          user={user}
          isDoctor={activeTab === 'doctors'}
          onDelete={() =>
            activeTab === 'doctors' ? onDeleteDoctor(user.id) : onDeletePatient(user.id)
          }
        />
      ))}

        {filtered.length === 0 && (
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyText}>No users found.</Text>
        </View>
        )}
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
  title: {
    fontSize: 44,
    fontWeight: '700',
    color: '#1D1D1D',
  },
  logoRow: {
    marginBottom: 10,
  },
  subtitle: {
    marginTop: 4,
    color: '#4B5563',
    marginBottom: 12,
  },
  addButton: {
    backgroundColor: '#0C5EDB',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginBottom: 14,
  },
  addButtonText: {
    color: '#FFFFFF',
    marginLeft: 8,
    fontWeight: '700',
    fontSize: 16,
  },
  tabRow: {
    flexDirection: 'row',
    marginBottom: 14,
    backgroundColor: '#ECEEF3',
    borderRadius: 10,
    padding: 4,
  },
  tabButton: {
    flex: 1,
    borderWidth: 0,
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 10,
  },
  tabButtonActive: {
    backgroundColor: '#FFFFFF',
  },
  tabText: {
    color: '#1F2937',
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#0C5EDB',
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E7ECF5',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    marginLeft: 8,
    fontSize: 16,
  },
  filterRow: {
    marginBottom: 10,
  },
  filterChip: {
    borderWidth: 1,
    borderColor: '#D5DCE8',
    backgroundColor: '#F5F6FA',
    borderRadius: 16,
    paddingVertical: 9,
    paddingHorizontal: 14,
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: '#1F6BFF',
    borderColor: '#1F6BFF',
  },
  filterText: {
    color: '#374151',
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E7ECF5',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
  },
  avatarBox: {
    width: 58,
    height: 58,
    borderRadius: 12,
    backgroundColor: '#DCE8FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F1F1F',
  },
  userEmail: {
    marginTop: 2,
    color: '#4B5563',
    fontSize: 15,
  },
  trashBtn: {
    padding: 6,
  },
  emptyWrap: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: '#E7ECF5',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    padding: 14,
    alignItems: 'center',
  },
  emptyText: {
    color: '#6B7280',
  },
});
