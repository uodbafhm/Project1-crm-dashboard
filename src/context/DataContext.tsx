import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import {
  todayAppointments,
  allPatients,
  doctors as initialDoctors,
} from "../data/dentalData";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Patient {
  id: number;
  name: string;
  phone: string;
  age: number;
  treatmentKey: string;
  lastVisitKey: string;
  status: "VIP" | "Regular" | "New";
  avatar: string;
  totalSpent: number;
  visits: number;
}

export interface Appointment {
  id: number;
  patient: string;
  time: string;
  duration: number;
  treatmentKey: string;
  doctor: string;
  status: "confirmed" | "in-progress" | "waiting" | "cancelled";
  avatar: string;
  room: string;
  phone: string;
}

export interface Doctor {
  id: number;
  name: string;
  specialtyKey: string;
  patients: number;
  rating: number;
  avatar: string;
  color: string;
  appointments: number;
}

export interface Invoice {
  id: number;
  patient: string;
  treatmentKey: string;
  amount: number;
  date: string;
  status: "paid" | "pending" | "overdue";
  doctor: string;
}

// ─── Context type ─────────────────────────────────────────────────────────────

interface DataContextType {
  // Patients
  patients: Patient[];
  addPatient: (p: Omit<Patient, "id">) => Promise<void>;
  updatePatient: (id: number, p: Partial<Patient>) => Promise<void>;
  deletePatient: (id: number) => Promise<void>;

  // Appointments
  appointments: Appointment[];
  addAppointment: (a: Omit<Appointment, "id">) => Promise<void>;
  updateAppointment: (id: number, a: Partial<Appointment>) => Promise<void>;
  deleteAppointment: (id: number) => Promise<void>;

  // Doctors
  doctors: Doctor[];
  addDoctor: (d: Omit<Doctor, "id">) => Promise<void>;
  updateDoctor: (id: number, d: Partial<Doctor>) => Promise<void>;
  deleteDoctor: (id: number) => Promise<void>;

  // Invoices
  invoices: Invoice[];
  addInvoice: (inv: Omit<Invoice, "id">) => Promise<void>;
  updateInvoice: (id: number, inv: Partial<Invoice>) => Promise<void>;
  deleteInvoice: (id: number) => Promise<void>;

  // Status
  isConnected: boolean;
  loading: boolean;
}

// ─── Initial invoice data ─────────────────────────────────────────────────────

const initialInvoices: Invoice[] = [
  { id: 1, patient: "Fatima Zahra El Idrissi", treatmentKey: "orthodontie", amount: 3500, date: "2025-01-15", status: "paid", doctor: "Dr. Benali" },
  { id: 2, patient: "Youssef Amrani", treatmentKey: "detartrage", amount: 450, date: "2025-01-15", status: "paid", doctor: "Dr. Chakir" },
  { id: 3, patient: "Samira Ouali", treatmentKey: "implants", amount: 8000, date: "2025-01-14", status: "pending", doctor: "Dr. Benali" },
  { id: 4, patient: "Khalid Bennani", treatmentKey: "extraction", amount: 600, date: "2025-01-13", status: "paid", doctor: "Dr. Radi" },
  { id: 5, patient: "Nadia Tazi", treatmentKey: "blanchiment", amount: 1200, date: "2025-01-12", status: "pending", doctor: "Dr. Chakir" },
  { id: 6, patient: "Omar Kettani", treatmentKey: "implants", amount: 9500, date: "2025-01-10", status: "overdue", doctor: "Dr. Radi" },
  { id: 7, patient: "Zineb Hajji", treatmentKey: "blanchiment", amount: 1100, date: "2025-01-08", status: "paid", doctor: "Dr. Chakir" },
];

const initialDoctorsWithId: Doctor[] = initialDoctors.map((d, i) => ({ ...d, id: i + 1 }));

// ─── Context ──────────────────────────────────────────────────────────────────

const DataContext = createContext<DataContextType>({} as DataContextType);

export function DataProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState<Patient[]>(allPatients as Patient[]);
  const [appointments, setAppointments] = useState<Appointment[]>(todayAppointments as Appointment[]);
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctorsWithId);
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [isConnected, setIsConnected] = useState(false);
  const [loading, setLoading] = useState(false);

  // ── Try to load from Supabase if configured ────────────────────────────────
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    setLoading(true);

    Promise.all([
      supabase.from("patients").select("*"),
      supabase.from("appointments").select("*"),
      supabase.from("doctors").select("*"),
      supabase.from("invoices").select("*"),
    ])
      .then(([pRes, aRes, dRes, iRes]) => {
        if (!pRes.error && pRes.data?.length) setPatients(pRes.data as Patient[]);
        if (!aRes.error && aRes.data?.length) setAppointments(aRes.data as Appointment[]);
        if (!dRes.error && dRes.data?.length) setDoctors(dRes.data as Doctor[]);
        if (!iRes.error && iRes.data?.length) setInvoices(iRes.data as Invoice[]);
        setIsConnected(true);
      })
      .catch(() => setIsConnected(false))
      .finally(() => setLoading(false));
  }, []);

  // ── Generic helper: next local ID ─────────────────────────────────────────
  const nextId = (arr: { id: number }[]) =>
    arr.length > 0 ? Math.max(...arr.map((x) => x.id)) + 1 : 1;

  // ─── Patients CRUD ───────────────────────────────────────────────────────

  const addPatient = async (p: Omit<Patient, "id">) => {
    const newItem: Patient = { ...p, id: nextId(patients) };
    setPatients((prev) => [newItem, ...prev]);
    if (isConnected && supabase) {
      await supabase.from("patients").insert([newItem]);
    }
  };

  const updatePatient = async (id: number, p: Partial<Patient>) => {
    setPatients((prev) => prev.map((x) => (x.id === id ? { ...x, ...p } : x)));
    if (isConnected && supabase) {
      await supabase.from("patients").update(p).eq("id", id);
    }
  };

  const deletePatient = async (id: number) => {
    setPatients((prev) => prev.filter((x) => x.id !== id));
    if (isConnected && supabase) {
      await supabase.from("patients").delete().eq("id", id);
    }
  };

  // ─── Appointments CRUD ───────────────────────────────────────────────────

  const addAppointment = async (a: Omit<Appointment, "id">) => {
    const newItem: Appointment = { ...a, id: nextId(appointments) };
    setAppointments((prev) => [newItem, ...prev]);
    if (isConnected && supabase) {
      await supabase.from("appointments").insert([newItem]);
    }
  };

  const updateAppointment = async (id: number, a: Partial<Appointment>) => {
    setAppointments((prev) => prev.map((x) => (x.id === id ? { ...x, ...a } : x)));
    if (isConnected && supabase) {
      await supabase.from("appointments").update(a).eq("id", id);
    }
  };

  const deleteAppointment = async (id: number) => {
    setAppointments((prev) => prev.filter((x) => x.id !== id));
    if (isConnected && supabase) {
      await supabase.from("appointments").delete().eq("id", id);
    }
  };

  // ─── Doctors CRUD ────────────────────────────────────────────────────────

  const addDoctor = async (d: Omit<Doctor, "id">) => {
    const newItem: Doctor = { ...d, id: nextId(doctors) };
    setDoctors((prev) => [newItem, ...prev]);
    if (isConnected && supabase) {
      await supabase.from("doctors").insert([newItem]);
    }
  };

  const updateDoctor = async (id: number, d: Partial<Doctor>) => {
    setDoctors((prev) => prev.map((x) => (x.id === id ? { ...x, ...d } : x)));
    if (isConnected && supabase) {
      await supabase.from("doctors").update(d).eq("id", id);
    }
  };

  const deleteDoctor = async (id: number) => {
    setDoctors((prev) => prev.filter((x) => x.id !== id));
    if (isConnected && supabase) {
      await supabase.from("doctors").delete().eq("id", id);
    }
  };

  // ─── Invoices CRUD ───────────────────────────────────────────────────────

  const addInvoice = async (inv: Omit<Invoice, "id">) => {
    const newItem: Invoice = { ...inv, id: nextId(invoices) };
    setInvoices((prev) => [newItem, ...prev]);
    if (isConnected && supabase) {
      await supabase.from("invoices").insert([newItem]);
    }
  };

  const updateInvoice = async (id: number, inv: Partial<Invoice>) => {
    setInvoices((prev) => prev.map((x) => (x.id === id ? { ...x, ...inv } : x)));
    if (isConnected && supabase) {
      await supabase.from("invoices").update(inv).eq("id", id);
    }
  };

  const deleteInvoice = async (id: number) => {
    setInvoices((prev) => prev.filter((x) => x.id !== id));
    if (isConnected && supabase) {
      await supabase.from("invoices").delete().eq("id", id);
    }
  };

  return (
    <DataContext.Provider
      value={{
        patients, addPatient, updatePatient, deletePatient,
        appointments, addAppointment, updateAppointment, deleteAppointment,
        doctors, addDoctor, updateDoctor, deleteDoctor,
        invoices, addInvoice, updateInvoice, deleteInvoice,
        isConnected, loading,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  return useContext(DataContext);
}
