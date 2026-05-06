'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createKabko, updateKabko, getProvinsi } from '../lib/api';

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200';
const labelClass = 'mb-1.5 block text-sm font-medium text-slate-700';

export default function KabkoForm({ initialData = null, isEdit = false }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    nama: '',
    id_provinsi: '',
  });

  const [provinsiList, setProvinsiList] = useState([]);

  // Load provinsi
  useEffect(() => {
    getProvinsi()
      .then(setProvinsiList)
      .catch((err) => alert('Gagal memuat provinsi: ' + err.message));
  }, []);

  // Isi form jika edit
  useEffect(() => {
    if (initialData) {
      setForm({
        nama: initialData.nama || '',
        id_provinsi: initialData.id_provinsi ? String(initialData.id_provinsi) : '',
      });
    }
  }, [initialData]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    const payload = {
      nama: form.nama,
      id_provinsi: form.id_provinsi === '' ? null : Number(form.id_provinsi),
    };

    try {
      if (isEdit && initialData?.id) {
        await updateKabko(initialData.id, payload);
        alert('Data kabko berhasil diubah');
      } else {
        await createKabko(payload);
        alert('Data kabko berhasil ditambahkan');
      }
      // Hard redirect agar server component me-refetch data terbaru
      window.location.href = '/kabko';
    } catch (error) {
      alert(error.message);
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={labelClass}>Nama Kabupaten/Kota *</label>
          <input
            className={inputClass}
            type="text"
            name="nama"
            value={form.nama}
            onChange={handleChange}
            placeholder="Masukkan nama kabko"
            required
          />
        </div>

        <div>
          <label className={labelClass}>Provinsi *</label>
          <select
            className={inputClass}
            name="id_provinsi"
            value={form.id_provinsi}
            onChange={handleChange}
            required
          >
            <option value="">-- Pilih Provinsi --</option>
            {provinsiList.map((item) => (
              <option key={item.id} value={String(item.id)}>
                {item.nama}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-50"
        >
          {loading ? 'Menyimpan...' : isEdit ? 'Update' : 'Simpan'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-xl border border-slate-300 px-6 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
        >
          Batal
        </button>
      </div>
    </form>
  );
}
