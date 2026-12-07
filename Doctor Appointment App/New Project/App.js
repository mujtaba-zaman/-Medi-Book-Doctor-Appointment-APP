import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { AuthProvider, useAuth } from './contexts/AuthContext';

import LoginScreen from './screens/auth/LoginScreen';
import SignupScreen from './screens/auth/SignupScreen';

import PatientHomeScreen from './screens/patient/HomeScreen';
import PatientBookingScreen from './screens/patient/BookingScreen';
import PatientAppointmentsScreen from './screens/patient/AppointmentsScreen';
import PatientProfileScreen from './screens/patient/ProfileScreen';
import PatientAppointmentDetailScreen from './screens/patient/AppointmentDetailScreen';
import PatientEditProfileScreen from './screens/patient/EditProfileScreen';

import DoctorAppointmentListScreen from './screens/doctor/AppointmentListScreen';
import DoctorAppointmentDetailScreen from './screens/doctor/AppointmentDetailScreen';
import DoctorProfileScreen from './screens/doctor/ProfileScreen';
import DoctorEditProfileScreen from './screens/doctor/EditProfileScreen';

import AdminDashboardScreen from './screens/admin/DashboardScreen';
import AdminUsersScreen from './screens/admin/UsersScreen';
import AdminProfileScreen from './screens/admin/ProfileScreen';
import AdminEditProfileScreen from './screens/admin/EditProfileScreen';
import AdminSecurityScreen from './screens/admin/SecurityScreen';
import AdminNotificationsScreen from './screens/admin/NotificationsScreen';
import SplashScreen from './screens/SplashScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#FFFFFF',
    primary: '#1F6BFF',
  },
};

function PatientHomeStack({ doctors, onCreateAppointment }) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="PatientHomeMain" options={{ headerShown: false }}>
        {(props) => <PatientHomeScreen {...props} doctors={doctors} />}
      </Stack.Screen>
      <Stack.Screen
        name="Booking"
        options={{
          title: '',
          headerShadowVisible: false,
        }}
      >
        {(props) => (
          <PatientBookingScreen
            {...props}
            doctors={doctors}
            onCreateAppointment={onCreateAppointment}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

function PatientAppointmentsStack({ appointments }) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="PatientAppointmentsMain" options={{ headerShown: false }}>
        {(props) => <PatientAppointmentsScreen {...props} appointments={appointments} />}
      </Stack.Screen>
      <Stack.Screen
        name="PatientAppointmentDetail"
        component={PatientAppointmentDetailScreen}
        options={{ title: 'Appointment Detail' }}
      />
    </Stack.Navigator>
  );
}

function PatientProfileStack({ profile, onSaveProfile, onLogout }) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="PatientProfileMain" options={{ headerShown: false }}>
        {(props) => (
          <PatientProfileScreen
            {...props}
            profile={profile}
            onLogout={onLogout}
            onEditProfile={() => props.navigation.navigate('PatientEditProfile')}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="PatientEditProfile" options={{ title: 'Edit Profile' }}>
        {(props) => (
          <PatientEditProfileScreen {...props} profile={profile} onSave={onSaveProfile} />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

function PatientTabs({ doctors, appointments, onCreateAppointment, onLogout, patientProfile, onSavePatientProfile }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#1F6BFF',
        tabBarInactiveTintColor: '#7A7A7A',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          textTransform: 'uppercase',
        },
        tabBarIcon: ({ color, size }) => {
          const icons = { Home: 'home', Appointments: 'event-note', Profile: 'person' };
          return <MaterialIcons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home">
        {() => <PatientHomeStack doctors={doctors} onCreateAppointment={onCreateAppointment} />}
      </Tab.Screen>
      <Tab.Screen name="Appointments">
        {() => <PatientAppointmentsStack appointments={appointments} />}
      </Tab.Screen>
      <Tab.Screen name="Profile">
        {() => (
          <PatientProfileStack
            profile={patientProfile}
            onSaveProfile={onSavePatientProfile}
            onLogout={onLogout}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function PatientFlow({
  doctors,
  appointments,
  onCreateAppointment,
  onLogout,
  patientProfile,
  onSavePatientProfile,
}) {
  return (
    <PatientTabs
      doctors={doctors}
      appointments={appointments}
      onCreateAppointment={onCreateAppointment}
      onLogout={onLogout}
      patientProfile={patientProfile}
      onSavePatientProfile={onSavePatientProfile}
    />
  );
}

function DoctorFlow({ appointments, onUpdateAppointmentStatus, onLogout, doctorProfile, onSaveDoctorProfile }) {
  function DoctorAppointmentsStack() {
    return (
      <Stack.Navigator>
        <Stack.Screen name="DoctorAppointments" options={{ headerShown: false }}>
          {(props) => (
            <DoctorAppointmentListScreen
              {...props}
              appointments={appointments}
              onUpdateAppointmentStatus={onUpdateAppointmentStatus}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="DoctorAppointmentDetail" options={{ headerShown: false }}>
          {(props) => (
            <DoctorAppointmentDetailScreen
              {...props}
              onUpdateAppointmentStatus={onUpdateAppointmentStatus}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    );
  }

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#1F6BFF',
        tabBarInactiveTintColor: '#7A7A7A',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          textTransform: 'uppercase',
        },
        tabBarIcon: ({ color, size }) => {
          const icons = { Appointments: 'event-note', Profile: 'person' };
          return <MaterialIcons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Appointments" component={DoctorAppointmentsStack} />
      <Tab.Screen name="Profile">
        {(props) => (
          <Stack.Navigator>
            <Stack.Screen name="DoctorProfileMain" options={{ headerShown: false }}>
              {(innerProps) => (
                <DoctorProfileScreen {...innerProps} profile={doctorProfile} onLogout={onLogout} />
              )}
            </Stack.Screen>
            <Stack.Screen name="DoctorEditProfile" options={{ title: 'Edit Profile' }}>
              {(innerProps) => (
                <DoctorEditProfileScreen {...innerProps} profile={doctorProfile} onSave={onSaveDoctorProfile} />
              )}
            </Stack.Screen>
          </Stack.Navigator>
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function AdminFlow({
  doctors,
  patients,
  appointments,
  onLogout,
  adminProfile,
  onSaveAdminProfile,
  onDeleteDoctor,
  onDeletePatient,
  onAddDoctorInfo,
}) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#1F6BFF',
        tabBarInactiveTintColor: '#7A7A7A',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
        tabBarStyle: {
          borderTopLeftRadius: 18,
          borderTopRightRadius: 18,
          height: 70,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarIcon: ({ color, size }) => {
          const icons = { Dashboard: 'dashboard', Users: 'groups', Profile: 'person' };
          return <MaterialIcons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard">
        {() => <AdminDashboardScreen doctors={doctors} patients={patients} appointments={appointments} />}
      </Tab.Screen>
      <Tab.Screen name="Users">
        {() => (
          <AdminUsersScreen
            doctors={doctors}
            patients={patients}
            onDeleteDoctor={onDeleteDoctor}
            onDeletePatient={onDeletePatient}
            onAddDoctor={onAddDoctorInfo}
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="Profile">
        {(props) => (
          <Stack.Navigator>
            <Stack.Screen name="AdminProfileMain" options={{ headerShown: false }}>
              {(innerProps) => (
                <AdminProfileScreen {...innerProps} profile={adminProfile} onLogout={onLogout} />
              )}
            </Stack.Screen>
            <Stack.Screen name="AdminEditProfile" options={{ title: 'Edit Profile' }}>
              {(innerProps) => (
                <AdminEditProfileScreen {...innerProps} profile={adminProfile} onSave={onSaveAdminProfile} />
              )}
            </Stack.Screen>
            <Stack.Screen name="AdminSecurity" component={AdminSecurityScreen} options={{ title: 'Password & Security' }} />
            <Stack.Screen
              name="AdminNotifications"
              component={AdminNotificationsScreen}
              options={{ title: 'Notification Preferences' }}
            />
          </Stack.Navigator>
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function mapFirebaseAuthError(code) {
  const map = {
    'auth/invalid-email': 'Invalid email address.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/user-not-found': 'No account found for this email.',
    'auth/wrong-password': 'Incorrect password.',
    'auth/invalid-credential': 'Email or password is incorrect.',
    'auth/email-already-in-use': 'This email is already registered.',
    'auth/weak-password': 'Password should be at least 6 characters.',
    'auth/network-request-failed': 'Network error. Check your connection.',
    'auth/operation-not-allowed': 'Enable Email/Password sign-in in Firebase Authentication.',
    'auth/api-key-not-valid': 'Firebase API key is invalid. Verify expo.extra.firebase in app.json.',
    'auth/invalid-api-key': 'Firebase API key is invalid. Verify expo.extra.firebase in app.json.',
  };
  return map[code] || `Something went wrong (${code || 'unknown error'}).`;
}

function AppNavigator() {
  const {
    configured,
    profile,
    doctors,
    patients,
    appointments,
    authLoading,
    login,
    signup,
    logout,
    saveProfile,
    createAppointment,
    updateAppointmentStatus,
    deleteUserById,
    onAddDoctorInfo,
  } = useAuth();

  const [splashDone, setSplashDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setSplashDone(true), 1700);
    return () => clearTimeout(t);
  }, []);

  const patientProfile = useMemo(() => {
    if (!profile) return { name: '', email: '', age: '', phone: '', address: '', bloodType: '', emergencyContact: '' };
    return {
      uid: profile.uid,
      name: profile.name || '',
      email: profile.email || '',
      age: profile.age != null && profile.age !== '' ? String(profile.age) : '',
      phone: profile.phone || '',
      address: profile.address || '',
      bloodType: profile.bloodType || '',
      emergencyContact: profile.emergencyContact || '',
    };
  }, [profile]);

  const doctorProfile = useMemo(() => {
    if (!profile) {
      return { name: '', email: '', age: '', phone: '', address: '', specialization: 'General Physician', experience: '' };
    }
    return {
      uid: profile.uid,
      name: profile.name || '',
      email: profile.email || '',
      age: profile.age != null && profile.age !== '' ? String(profile.age) : '',
      phone: profile.phone || '',
      address: profile.address || '',
      specialization: profile.specialization || 'General Physician',
      experience: profile.experience || '',
    };
  }, [profile]);

  const adminProfile = useMemo(() => {
    if (!profile) return { name: '', email: '', age: '', phone: '', address: '' };
    return {
      uid: profile.uid,
      name: profile.name || '',
      email: profile.email || '',
      age: profile.age != null && profile.age !== '' ? String(profile.age) : '',
      phone: profile.phone || '',
      address: profile.address || '',
    };
  }, [profile]);

  const onSavePatientProfile = async (form) => {
    if (!profile?.uid) return;
    await saveProfile({ ...form, uid: profile.uid });
  };
  const onSaveDoctorProfile = async (form) => {
    if (!profile?.uid) return;
    await saveProfile({ ...form, uid: profile.uid });
  };
  const onSaveAdminProfile = async (form) => {
    if (!profile?.uid) return;
    await saveProfile({ ...form, uid: profile.uid });
  };

  const waitAuth = configured && authLoading;

  if (!splashDone || waitAuth) {
    return (
      <>
        <StatusBar style="dark" />
        {!splashDone ? (
          <SplashScreen />
        ) : (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
            <ActivityIndicator size="large" color="#1F6BFF" />
          </View>
        )}
      </>
    );
  }

  const currentRole = profile?.role;

  return (
    <>
      <StatusBar style="dark" />
      <NavigationContainer theme={theme}>
        {!configured ? (
          <Stack.Navigator>
            <Stack.Screen name="Login" options={{ headerShown: false }}>
              {(props) => (
                <View style={{ flex: 1 }}>
                  <View style={{ backgroundColor: '#FEF3C7', padding: 12 }}>
                    <Text style={{ color: '#92400E', textAlign: 'center', fontSize: 13 }}>
                      Add Firebase Web config under expo.extra.firebase in app.json, then restart Expo.
                    </Text>
                  </View>
                  <LoginScreen
                    {...props}
                    configured={false}
                    onLogin={async () => {}}
                    mapError={mapFirebaseAuthError}
                  />
                </View>
              )}
            </Stack.Screen>
          </Stack.Navigator>
        ) : !profile ? (
          <Stack.Navigator>
            <Stack.Screen name="Login" options={{ headerShown: false }}>
              {(props) => (
                <LoginScreen
                  {...props}
                  configured
                  onLogin={login}
                  mapError={mapFirebaseAuthError}
                />
              )}
            </Stack.Screen>
            <Stack.Screen name="Signup" options={{ headerShown: false }}>
              {(props) => (
                <SignupScreen
                  {...props}
                  onSignup={signup}
                  mapError={mapFirebaseAuthError}
                />
              )}
            </Stack.Screen>
          </Stack.Navigator>
        ) : currentRole === 'patient' ? (
          <PatientFlow
            doctors={doctors}
            appointments={appointments}
            onCreateAppointment={createAppointment}
            onLogout={logout}
            patientProfile={patientProfile}
            onSavePatientProfile={onSavePatientProfile}
          />
        ) : currentRole === 'doctor' ? (
          <DoctorFlow
            appointments={appointments}
            onUpdateAppointmentStatus={updateAppointmentStatus}
            onLogout={logout}
            doctorProfile={doctorProfile}
            onSaveDoctorProfile={onSaveDoctorProfile}
          />
        ) : (
          <AdminFlow
            doctors={doctors}
            patients={patients}
            appointments={appointments}
            onLogout={logout}
            adminProfile={adminProfile}
            onSaveAdminProfile={onSaveAdminProfile}
            onDeleteDoctor={deleteUserById}
            onDeletePatient={deleteUserById}
            onAddDoctorInfo={onAddDoctorInfo}
          />
        )}
      </NavigationContainer>
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
