'use client';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { api, errorMessage } from '@/lib/api';
import { useAuth } from '@/components/AuthProvider';

interface Form { name: string; address: string; city: string; phone: string }

export default function ClinicPage() {
  const { user } = useAuth();
  const [f, setF] = useState<Form>({ name: '', address: '', city: '', phone: '' });
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user?.role !== 'admin') return;
    api<Partial<Form>>('/staff/clinic').then((c) => setF({ name: c.name || '', address: c.address || '', city: c.city || '', phone: c.phone || '' })).catch((e) => setError(errorMessage(e)));
  }, [user]);

  if (user && user.role !== 'admin') return <p>Only admins can edit clinic details.</p>;
  const set = (k: keyof Form) => (e: ChangeEvent<HTMLInputElement>) => { setSaved(false); setF({ ...f, [k]: e.target.value }); };

  async function submit(e: FormEvent) {
    e.preventDefault(); setError(''); setSaved(false);
    try { await api('/staff/clinic', { method: 'PUT', body: f }); setSaved(true); }
    catch (err) { setError(errorMessage(err)); }
  }

  return (
    <>
      <h1>Clinic details</h1>
      <p className="muted">Shown on the patient site and in confirmation emails.</p>
      <form className="card" style={{ maxWidth: 520 }} onSubmit={submit}>
        <label htmlFor="n">Clinic name</label><input id="n" required value={f.name} onChange={set('name')} />
        <label htmlFor="a">Address</label><input id="a" value={f.address} onChange={set('address')} />
        <label htmlFor="c">City</label><input id="c" value={f.city} onChange={set('city')} />
        <label htmlFor="p">Phone</label><input id="p" type="tel" value={f.phone} onChange={set('phone')} />
        {error && <p className="error">{error}</p>}
        {saved && <p className="ok">Saved.</p>}
        <p><button className="btn" type="submit">Save</button></p>
      </form>
    </>
  );
}
