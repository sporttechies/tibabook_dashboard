export type Role = 'doctor' | 'admin';
export interface StaffUser { id: string; name: string; email: string; role: Role; doctorId: string | null }
export interface AuthResponse { token: string; user: StaffUser }
export type Status = 'booked' | 'completed' | 'cancelled' | 'no_show';
export interface Appt {
  id: string; starts_at: string; ends_at: string; status: Status; reason: string | null; doctor_id: string;
  doctor_name: string; specialty: string; patient_name: string; patient_email: string; patient_phone: string | null;
}
export interface Stats { today: number; upcoming: number; completed_month: number; patients: number }
export interface DoctorRow { id: string; user_id: string; name: string; email: string; phone: string | null; specialty: string; bio: string | null; fee_cents: number; active: boolean }
export interface HoursBlock { weekday: number; start_time: string; end_time: string; slot_minutes: number }
export interface Clinic { name: string; address: string | null; city: string | null; phone: string | null }
