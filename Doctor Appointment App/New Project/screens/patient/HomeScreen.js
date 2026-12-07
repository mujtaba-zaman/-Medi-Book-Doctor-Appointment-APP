import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../../components/AppLogo';

const categories = ['Cardiology', 'Neurology', 'Pediatrics', 'Ophthalmology'];
const categoryIcons = ['favorite', 'verified', 'child-care', 'visibility'];

export default function HomeScreen({ doctors, navigation }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory ? doctor.specialty === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <AppLogo size={26} textSize={20} />
          <MaterialIcons name="notifications-none" color="#1F6BFF" size={24} />
        </View>

      <Text style={styles.title}>Find your specialist</Text>
      <Text style={styles.subtitle}>Search among 2,000+ certified medical professionals.</Text>
      <View style={styles.searchContainer}>
        <MaterialIcons name="search" size={20} color="#6A6A6A" />
        <TextInput
          placeholder="Search doctors, clinics, or specialities"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      <View style={styles.categoryGrid}>
        {categories.map((category, index) => (
          <TouchableOpacity
            key={category}
            style={[styles.categoryCard, selectedCategory === category && styles.categoryCardActive]}
            onPress={() => setSelectedCategory(selectedCategory === category ? '' : category)}
          >
            <MaterialIcons
              name={categoryIcons[index]}
              size={20}
              color={selectedCategory === category ? '#FFFFFF' : '#1F6BFF'}
            />
            <Text style={[styles.categoryText, selectedCategory === category && styles.categoryTextActive]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Top Rated Doctors</Text>
        <Text style={styles.viewAll}>View All</Text>
      </View>
        {filteredDoctors.map((doctor) => (
        <View key={doctor.id} style={styles.doctorCard}>
          <View style={styles.doctorImagePlaceholder} />
          <View style={styles.doctorInfo}>
            <Text style={styles.doctorName}>{doctor.name}</Text>
            <Text style={styles.doctorSpec}>{doctor.specialty}</Text>
            <Text style={styles.reviewText}>
              {doctor.rating} ({doctor.reviews} Reviews)
            </Text>
          </View>
          <TouchableOpacity style={styles.bookButton} onPress={() => navigation.navigate('Booking', { doctor })}>
            <Text style={styles.bookText}>Book</Text>
          </TouchableOpacity>
        </View>
        ))}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 17,
    color: '#383838',
    marginBottom: 18,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DDE7FF',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 18,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    marginLeft: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#242424',
    marginBottom: 10,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  categoryCard: {
    width: '48%',
    borderWidth: 1,
    borderColor: '#E9ECF7',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 14,
    marginBottom: 10,
  },
  categoryCardActive: {
    backgroundColor: '#1F6BFF',
    borderColor: '#1F6BFF'
  },
  categoryText: {
    color: '#202020',
    fontWeight: '500',
    marginTop: 10,
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 6,
  },
  viewAll: {
    color: '#1F6BFF',
    fontWeight: '600',
  },
  doctorCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ECEFF6',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  doctorImagePlaceholder: {
    width: 62,
    height: 62,
    borderRadius: 10,
    backgroundColor: '#D7E4FF',
    marginRight: 12,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 20,
    color: '#1A1A1A',
    fontWeight: '700',
  },
  doctorSpec: {
    fontSize: 17,
    color: '#454545',
    marginTop: 3,
  },
  reviewText: {
    fontSize: 16,
    color: '#6A6A6A',
    marginTop: 5,
  },
  bookButton: {
    backgroundColor: '#0C5EDB',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  bookText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
});
