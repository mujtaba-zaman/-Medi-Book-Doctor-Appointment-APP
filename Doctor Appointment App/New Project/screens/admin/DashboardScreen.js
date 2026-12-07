import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLogo from '../../components/AppLogo';
import { getSupabase, getSupabasePublicInfo, isSupabaseConfigured } from '../../lib/supabase';

export default function DashboardScreen({ doctors, patients, appointments }) {
  const [supabaseProbe, setSupabaseProbe] = useState({ phase: 'idle', message: '' });
  const [probeKey, setProbeKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    if (!isSupabaseConfigured()) {
      setSupabaseProbe({
        phase: 'skipped',
        message: 'Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY in your local .env file, then reload.',
      });
      return undefined;
    }
    setSupabaseProbe({ phase: 'checking', message: '' });
    const client = getSupabase();
    if (!client) {
      setSupabaseProbe({ phase: 'error', message: 'Supabase client could not be created.' });
      return undefined;
    }
    (async () => {
      const { error } = await client.auth.getSession();
      if (cancelled) return;
      if (error) {
        setSupabaseProbe({ phase: 'error', message: error.message });
      } else {
        const pub = getSupabasePublicInfo();
        setSupabaseProbe({
          phase: 'ok',
          message: 'Supabase API reachable (live auth.getSession). Data flow still uses Firebase.',
          verifiedAt: new Date().toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }),
          projectRef: pub?.projectRef,
          apiHost: pub?.apiHost,
        });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [probeKey]);

  const retrySupabase = () => setProbeKey((k) => k + 1);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.logoRow}>
          <AppLogo size={24} textSize={18} />
        </View>
      <Text style={styles.kicker}>Clinical Overview</Text>
      <Text style={styles.title}>Dashboard</Text>

        <View style={[styles.card, styles.probeCard]}>
          <View style={styles.cardTop}>
            <View style={styles.iconBox}>
              <MaterialIcons name="cloud-done" size={20} color="#0F766E" />
            </View>
            <Text style={styles.badge}>SUPABASE — LIVE STATUS</Text>
          </View>
          {supabaseProbe.phase === 'checking' ? (
            <View style={styles.probeRow}>
              <ActivityIndicator color="#0F766E" style={styles.probeSpinner} />
              <Text style={styles.probeText}>Checking Supabase…</Text>
            </View>
          ) : (
            <>
              <Text
                style={[
                  styles.probeText,
                  supabaseProbe.phase === 'ok' && styles.probeOk,
                  supabaseProbe.phase === 'error' && styles.probeErr,
                ]}
              >
                {supabaseProbe.message}
              </Text>
              {supabaseProbe.phase === 'ok' && supabaseProbe.projectRef ? (
                <View style={styles.probeMetaBlock}>
                  <Text style={styles.probeMeta}>Project ref: {supabaseProbe.projectRef}</Text>
                  {!!supabaseProbe.apiHost && (
                    <Text style={styles.probeMeta}>API host: {supabaseProbe.apiHost}</Text>
                  )}
                  {!!supabaseProbe.verifiedAt && (
                    <Text style={styles.probeMeta}>Verified: {supabaseProbe.verifiedAt}</Text>
                  )}
                </View>
              ) : null}
              {supabaseProbe.phase === 'error' && (
                <TouchableOpacity style={styles.probeBtn} onPress={retrySupabase}>
                  <Text style={styles.probeBtnText}>Retry check</Text>
                </TouchableOpacity>
              )}
            </>
          )}
        </View>

        <View style={styles.card}>
        <View style={styles.cardTop}>
          <View style={styles.iconBox}>
            <MaterialIcons name="medical-services" size={20} color="#1F6BFF" />
          </View>
          <Text style={styles.badge}>ACTIVE STAFF</Text>
        </View>
        <Text style={styles.value}>{doctors.length}</Text>
        <Text style={styles.metricTitle}>Total Doctors</Text>
        <Text style={styles.metricHint}>
          A comprehensive directory of specialized healthcare providers currently active in the sanctuary.
        </Text>
      </View>

      <View style={styles.card}>
        <View style={styles.cardTop}>
          <View style={styles.iconBox}>
            <MaterialIcons name="groups" size={20} color="#1F6BFF" />
          </View>
          <Text style={styles.badge}>POPULATION</Text>
        </View>
        <Text style={styles.value}>{patients.length}</Text>
        <Text style={styles.metricTitle}>Total Patients</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.cardTop}>
          <View style={styles.iconBox}>
            <MaterialIcons name="event-note" size={20} color="#1F6BFF" />
          </View>
          <Text style={styles.badge}>SCHEDULED</Text>
        </View>
        <Text style={styles.value}>{appointments.length}</Text>
        <Text style={styles.metricTitle}>Total Appointments</Text>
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
    paddingBottom: 26,
  },
  kicker: {
    fontSize: 14,
    color: '#344054',
    marginBottom: 4,
  },
  logoRow: {
    marginBottom: 10,
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    color: '#1D1D1D',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7ECF5',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#E8EEFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    color: '#35518B',
    fontWeight: '700',
    fontSize: 11,
    letterSpacing: 1.1,
  },
  value: {
    fontSize: 44,
    color: '#111827',
    fontWeight: '700',
    marginBottom: 2,
  },
  metricTitle: {
    fontSize: 18,
    color: '#1F2937',
    fontWeight: '600',
  },
  metricHint: {
    marginTop: 8,
    color: '#475467',
    lineHeight: 20,
  },
  probeCard: {
    borderColor: '#99F6E4',
    backgroundColor: '#F0FDFA',
  },
  probeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  probeSpinner: {
    marginRight: 10,
  },
  probeText: {
    fontSize: 14,
    color: '#134E4A',
    lineHeight: 20,
  },
  probeOk: {
    color: '#0F766E',
    fontWeight: '600',
  },
  probeErr: {
    color: '#B91C1C',
    fontWeight: '500',
  },
  probeBtn: {
    marginTop: 10,
    alignSelf: 'flex-start',
    backgroundColor: '#0F766E',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  probeBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
  },
  probeMetaBlock: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#99F6E4',
  },
  probeMeta: {
    fontSize: 12,
    color: '#115E59',
    marginBottom: 4,
    fontFamily: 'monospace',
  },
});
