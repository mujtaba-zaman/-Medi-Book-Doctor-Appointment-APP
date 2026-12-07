import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { Alert } from 'react-native';
import { getFirebase, isFirebaseConfigured } from '../lib/firebase';

const AuthContext = createContext(null);

function mapDoctorUser(d) {
  return {
    id: d.id,
    name: d.name || 'Doctor',
    specialty: d.specialization || d.specialty || 'General Physician',
    workType: d.workType || 'Full-time',
    email: d.email || '',
    rating: typeof d.rating === 'number' ? d.rating : 4.5,
    reviews: typeof d.reviews === 'number' ? d.reviews : 0,
    experience: d.experience || '—',
  };
}

function mapPatientUser(d) {
  return { id: d.id, name: d.name || 'Patient', email: d.email || '' };
}

function mapAppointment(id, data) {
  return {
    id,
    doctorId: data.doctorId || '',
    doctorName: data.doctorName || '',
    patientId: data.patientId || '',
    patientName: data.patientName || '',
    date: data.date || '',
    time: data.time || '',
    status: data.status || 'Pending',
    consultationType: data.consultationType || 'In Clinic',
    reason: data.reason || '',
    specialty: data.specialty || '',
    createdAtMs: typeof data.createdAtMs === 'number' ? data.createdAtMs : 0,
  };
}

export function AuthProvider({ children }) {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [authLoading, setAuthLoading] = useState(true);

  const configured = isFirebaseConfigured();

  useEffect(() => {
    const inst = getFirebase();
    if (!inst) {
      setAuthLoading(false);
      return undefined;
    }
    const { auth } = inst;
    return onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      if (!user) {
        setProfile(null);
        setAuthLoading(false);
      } else {
        setAuthLoading(true);
      }
    });
  }, [configured]);

  useEffect(() => {
    const inst = getFirebase();
    if (!inst || !firebaseUser) return undefined;
    const { db } = inst;
    const unsub = onSnapshot(doc(db, 'users', firebaseUser.uid), async (snap) => {
      try {
        if (!snap.exists()) {
          await setDoc(doc(db, 'users', firebaseUser.uid), {
            email: firebaseUser.email || '',
            name: firebaseUser.displayName || (firebaseUser.email || '').split('@')[0],
            role: 'patient',
            phone: '',
            age: '',
            address: '',
            bloodType: '',
            emergencyContact: '',
            specialization: '',
            experience: '',
            rating: 4.5,
            reviews: 0,
            workType: 'Full-time',
            createdAt: serverTimestamp(),
          });
          return;
        }
        const d = snap.data();
        const role = d.role || 'patient';
        setProfile({ uid: firebaseUser.uid, ...d, role });
      } catch (e) {
        console.warn('Profile snapshot', e);
      } finally {
        setAuthLoading(false);
      }
    });
    return () => unsub();
  }, [firebaseUser?.uid, configured]);

  useEffect(() => {
    const inst = getFirebase();
    if (!inst || !firebaseUser || !profile) return undefined;
    const { db } = inst;
    const unsubs = [];

    if (profile.role === 'patient' || profile.role === 'admin') {
      const q = query(collection(db, 'users'), where('role', '==', 'doctor'));
      unsubs.push(
        onSnapshot(q, (snap) => {
          const list = [];
          snap.forEach((d) => list.push(mapDoctorUser({ id: d.id, ...d.data() })));
          setDoctors(list);
        }),
      );
    } else {
      setDoctors([]);
    }

    if (profile.role === 'admin') {
      const qP = query(collection(db, 'users'), where('role', '==', 'patient'));
      unsubs.push(
        onSnapshot(qP, (snap) => {
          const list = [];
          snap.forEach((d) => list.push(mapPatientUser({ id: d.id, ...d.data() })));
          setPatients(list);
        }),
      );
    } else {
      setPatients([]);
    }

    let aq;
    if (profile.role === 'patient') {
      aq = query(collection(db, 'appointments'), where('patientId', '==', profile.uid));
    } else if (profile.role === 'doctor') {
      aq = query(collection(db, 'appointments'), where('doctorId', '==', profile.uid));
    } else if (profile.role === 'admin') {
      aq = query(collection(db, 'appointments'));
    }

    if (aq) {
      unsubs.push(
        onSnapshot(aq, (snap) => {
          const list = [];
          snap.forEach((d) => list.push(mapAppointment(d.id, d.data())));
          list.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
          setAppointments(list);
        }),
      );
    } else {
      setAppointments([]);
    }

    return () => unsubs.forEach((u) => u());
  }, [firebaseUser?.uid, profile?.uid, profile?.role, configured]);

  const login = useCallback(async (email, password) => {
    const inst = getFirebase();
    if (!inst) throw new Error('Firebase not configured');
    await signInWithEmailAndPassword(inst.auth, email.trim(), password);
  }, []);

  const signup = useCallback(async (name, email, password, role) => {
    const inst = getFirebase();
    if (!inst) throw new Error('Firebase not configured');
    const { auth, db } = inst;
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    const uid = cred.user.uid;
    const isDoctor = role === 'doctor';
    await setDoc(doc(db, 'users', uid), {
      email: email.trim(),
      name: isDoctor ? (name.startsWith('Dr.') ? name : `Dr. ${name}`) : name,
      role,
      phone: '',
      age: '',
      address: '',
      bloodType: '',
      emergencyContact: '',
      specialization: isDoctor ? 'General Physician' : '',
      experience: isDoctor ? '—' : '',
      rating: 4.5,
      reviews: 0,
      workType: 'Full-time',
      createdAt: serverTimestamp(),
    });
  }, []);

  const logout = useCallback(async () => {
    const inst = getFirebase();
    if (!inst) return;
    await signOut(inst.auth);
  }, []);

  const saveProfile = useCallback(async (partial) => {
    const inst = getFirebase();
    if (!inst || !partial) return;
    const uid = partial.uid;
    if (!uid) return;
    const { db } = inst;
    const { uid: _u, role: _r, ...rest } = partial;
    await updateDoc(doc(db, 'users', uid), rest);
  }, []);

  const createAppointment = useCallback(
    async (payload) => {
      const inst = getFirebase();
      if (!inst || !profile || profile.role !== 'patient') return;
      const { db } = inst;
      await addDoc(collection(db, 'appointments'), {
        patientId: profile.uid,
        patientName: profile.name || 'Patient',
        doctorId: payload.doctorId || '',
        doctorName: payload.doctorName || '',
        date: payload.date || '',
        time: payload.time || '',
        status: 'Pending',
        consultationType: payload.consultationType || 'In Clinic',
        reason: payload.reason || 'Booked from MediBook.',
        specialty: payload.specialty || 'Consultation',
        createdAt: serverTimestamp(),
        createdAtMs: Date.now(),
      });
    },
    [profile],
  );

  const updateAppointmentStatus = useCallback(
    async (id, status) => {
      const inst = getFirebase();
      if (!inst || !profile) return;
      const { db } = inst;
      if (profile.role !== 'doctor' && profile.role !== 'admin') return;
      await updateDoc(doc(db, 'appointments', id), { status });
    },
    [profile],
  );

  const deleteUserById = useCallback(
    async (userId) => {
      const inst = getFirebase();
      if (!inst || !profile || profile.role !== 'admin') return;
      const { db } = inst;
      if (userId === profile.uid) {
        Alert.alert('Not allowed', 'You cannot delete your own account from this list.');
        return;
      }
      await deleteDoc(doc(db, 'users', userId));
    },
    [profile],
  );

  const onAddDoctorInfo = useCallback(() => {
    Alert.alert(
      'Add doctor',
      'This app cannot create another user’s sign-in from the admin screen. In Firebase Console: Authentication → Add user, then in Firestore set users/{that uid} with role "doctor" and fields like name, specialization, workType.',
    );
  }, []);

  const value = useMemo(
    () => ({
      configured,
      firebaseUser,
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
    }),
    [
      configured,
      firebaseUser,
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
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
