import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function LoginScreen({ navigation, onLogin, mapError, configured = true }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async () => {
    if (!configured) return;
    if (!email || !password) {
      setError('Please enter email and password.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await onLogin(email.trim(), password);
    } catch (e) {
      setError(mapError ? mapError(e?.code) : e?.message || 'Login failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.logoBox}>
        <Text style={styles.logoPulse}>~</Text>
        <Text style={styles.logoText}>MediBook</Text>
      </View>
      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Sign in to continue your clinical journey.</Text>

      <View style={styles.inputWrap}>
        <MaterialIcons name="email" size={18} color="#5B6473" />
        <TextInput
          style={styles.input}
          placeholder="Email Address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          editable={configured && !submitting}
        />
      </View>
      <View style={styles.inputWrap}>
        <MaterialIcons name="lock" size={18} color="#5B6473" />
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          editable={configured && !submitting}
        />
      </View>

      {!!error && <Text style={styles.error}>{error}</Text>}

      <TouchableOpacity
        style={[styles.primaryButton, (!configured || submitting) && styles.primaryButtonDisabled]}
        onPress={handleLogin}
        disabled={!configured || submitting}
      >
        {submitting ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.primaryButtonText}>Login</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity disabled={submitting} onPress={() => navigation.navigate('Signup')}>
        <Text style={styles.link}>Don't have an account? Sign up</Text>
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
    padding: 20,
    justifyContent: 'center',
    flexGrow: 1,
  },
  logoBox: {
    width: 86,
    height: 86,
    borderRadius: 6,
    backgroundColor: '#1398D6',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 18,
  },
  logoPulse: {
    color: '#FFFFFF',
    fontSize: 20,
    marginBottom: -2,
  },
  logoText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    color: '#6B7280',
    marginTop: 6,
    marginBottom: 24,
    fontSize: 14,
  },
  inputWrap: {
    borderWidth: 1,
    borderColor: '#D9E4FA',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFCFF',
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 10,
    fontSize: 15,
  },
  error: {
    color: '#E53935',
    marginBottom: 10,
    fontSize: 13,
  },
  primaryButton: {
    backgroundColor: '#1F6BFF',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryButtonDisabled: {
    opacity: 0.6,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  link: {
    textAlign: 'center',
    marginTop: 16,
    color: '#1F6BFF',
    fontWeight: '500',
  },
});
