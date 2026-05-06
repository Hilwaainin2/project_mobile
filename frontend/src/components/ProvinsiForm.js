'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createProvinsi, updateProvinsi } from '../lib/api';

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200';
const labelClass = 'mb-1.5 block text-sm font-medium text-slate-700';

export default function ProvinsiForm({ initialData = null, isEdit = false }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ nama: '' });

  useEffect(() => {
    if (initialData) {
      setForm({ nama: initialData.nama || '' });
    }
  }, [initialData]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEdit && initialData?.id) {
        await updateProvinsi(initialData.id, form);
        alert('Data provinsi berhasil diubah');
      } else {
        await createProvinsi(form);
        alert('Data provinsi berhasil ditambahkan');
      }
      // Hard redirect agar server component me-refetch data terbaru
      window.location.href = '/provinsi';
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
      <div>
        <label className={labelClass}>Nama Provinsi *</label>
        <input
          className={inputClass}
          type="text"
          name="nama"
          value={form.nama}
          onChange={handleChange}
          placeholder="Masukkan nama provinsi"
          required
        />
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
