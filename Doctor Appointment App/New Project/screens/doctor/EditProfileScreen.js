import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function EditProfileScreen({ profile, onSave, navigation }) {
  const [form, setForm] = useState(profile);
  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Edit Doctor Profile</Text>
      <View style={styles.card}>
        <TextInput style={styles.input} value={form.name} onChangeText={(v) => update('name', v)} placeholder="Name" />
        <TextInput style={styles.input} value={form.email} onChangeText={(v) => update('email', v)} placeholder="Email" />
        <TextInput style={styles.input} value={form.age} onChangeText={(v) => update('age', v)} placeholder="Age" />
        <TextInput style={styles.input} value={form.phone} onChangeText={(v) => update('phone', v)} placeholder="Cell Number" />
        <TextInput style={styles.input} value={form.address} onChangeText={(v) => update('address', v)} placeholder="Address" />
        <TextInput
          style={styles.input}
          value={form.specialization}
          onChangeText={(v) => update('specialization', v)}
          placeholder="Specialization"
        />
        <TextInput
          style={styles.input}
          value={form.experience}
          onChangeText={(v) => update('experience', v)}
          placeholder="Experience"
        />
      </View>
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          onSave(form);
          navigation.goBack();
        }}
      >
        <Text style={styles.buttonText}>Save Changes</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB' },
  content: { padding: 16 },
  title: { fontSize: 24, fontWeight: '700', color: '#111827', marginBottom: 12 },
  card: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#E3E8F3', borderRadius: 14, padding: 14 },
  input: { borderWidth: 1, borderColor: '#D7E0F4', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11, marginBottom: 10, fontSize: 15 },
  button: { marginTop: 14, backgroundColor: '#0C5EDB', borderRadius: 12, paddingVertical: 13, alignItems: 'center' },
  buttonText: { color: '#FFF', fontWeight: '700' },
});
