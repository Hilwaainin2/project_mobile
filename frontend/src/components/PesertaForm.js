'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  createPeserta,
  updatePeserta,
  getProvinsi,
  getKabkoByProvinsi,
} from '../lib/api';

const AGAMA_OPTIONS = ['Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Konghucu', 'Lainnya'];

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200';
const labelClass = 'mb-1.5 block text-sm font-medium text-slate-700';

export default function PesertaForm({ initialData = null, isEdit = false }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    nama: '',
    tempatlahir: '',
    tanggallahir: '',
    agama: '',
    alamat: '',
    telepon: '',
    jk: '',
    hobi: '',
    foto: '',
    idkabko: '',
  });

  const [provinsiList, setProvinsiList] = useState([]);
  const [kabkoList, setKabkoList] = useState([]);
  const [selectedProvinsi, setSelectedProvinsi] = useState('');
  const [loadingKabko, setLoadingKabko] = useState(false);

  // Load daftar provinsi
  useEffect(() => {
    getProvinsi()
      .then(setProvinsiList)
      .catch((err) => alert('Gagal memuat provinsi: ' + err.message));
  }, []);

  // Isi form jika mode edit
  useEffect(() => {
    if (!initialData) return;

    setForm({
      nama: initialData.nama || '',
      tempatlahir: initialData.tempatlahir || '',
      tanggallahir: initialData.tanggallahir
        ? String(initialData.tanggallahir).substring(0, 10)
        : '',
      agama: initialData.agama || '',
      alamat: initialData.alamat || '',
      telepon: initialData.telepon || '',
      jk: initialData.jk ? String(initialData.jk) : '',
      hobi: initialData.hobi || '',
      foto: initialData.foto || '',
      idkabko: initialData.idkabko ? String(initialData.idkabko) : '',
    });

    if (initialData.id_provinsi) {
      const idProv = String(initialData.id_provinsi);
      setSelectedProvinsi(idProv);
      getKabkoByProvinsi(idProv)
        .then(setKabkoList)
        .catch((err) => console.error('Gagal load kabko:', err));
    }
  }, [initialData]);

  async function handleProvinsiChange(e) {
    const idProv = e.target.value;
    setSelectedProvinsi(idProv);
    setForm((prev) => ({ ...prev, idkabko: '' }));
    setKabkoList([]);

    if (!idProv) return;

    setLoadingKabko(true);
    try {
      const data = await getKabkoByProvinsi(idProv);
      setKabkoList(data);
    } catch (err) {
      alert('Gagal memuat kabko: ' + err.message);
    } finally {
      setLoadingKabko(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    const payload = {
      ...form,
      jk: form.jk === '' ? null : Number(form.jk),
      idkabko: form.idkabko === '' ? null : Number(form.idkabko),
    };

    try {
      if (isEdit && initialData?.id) {
        await updatePeserta(initialData.id, payload);
        alert('Data peserta berhasil diubah');
      } else {
        await createPeserta(payload);
        alert('Data peserta berhasil ditambahkan');
      }
      // Hard redirect agar server component me-refetch data terbaru
      window.location.href = '/peserta';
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
      {/* Baris 1: Nama & Tempat Lahir */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={labelClass}>Nama Lengkap *</label>
          <input
            className={inputClass}
            type="text"
            name="nama"
            value={form.nama}
            onChange={handleChange}
            placeholder="Masukkan nama lengkap"
            required
          />
        </div>
        <div>
          <label className={labelClass}>Tempat Lahir *</label>
          <input
            className={inputClass}
            type="text"
            name="tempatlahir"
            value={form.tempatlahir}
            onChange={handleChange}
            placeholder="Kota kelahiran"
            required
          />
        </div>
      </div>

      {/* Baris 2: Tanggal Lahir & JK */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={labelClass}>Tanggal Lahir *</label>
          <input
            className={inputClass}
            type="date"
            name="tanggallahir"
            value={form.tanggallahir}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label className={labelClass}>Jenis Kelamin *</label>
          <select
            className={inputClass}
            name="jk"
            value={form.jk}
            onChange={handleChange}
            required
          >
            <option value="">-- Pilih Jenis Kelamin --</option>
            <option value="1">Laki-laki</option>
            <option value="2">Perempuan</option>
          </select>
        </div>
      </div>

      {/* Baris 3: Agama & Telepon */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={labelClass}>Agama *</label>
          <select
            className={inputClass}
            name="agama"
            value={form.agama}
            onChange={handleChange}
            required
          >
            <option value="">-- Pilih Agama --</option>
            {AGAMA_OPTIONS.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Telepon *</label>
          <input
            className={inputClass}
            type="text"
            name="telepon"
            value={form.telepon}
            onChange={handleChange}
            placeholder="08xxxxxxxxxx"
            required
          />
        </div>
      </div>

      {/* Provinsi & Kabko */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={labelClass}>Provinsi *</label>
          <select
            className={inputClass}
            value={selectedProvinsi}
            onChange={handleProvinsiChange}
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
        <div>
          <label className={labelClass}>Kabupaten/Kota *</label>
          <select
            className={inputClass}
            name="idkabko"
            value={form.idkabko}
            onChange={handleChange}
            required
            disabled={loadingKabko || kabkoList.length === 0}
          >
            <option value="">
              {loadingKabko
                ? 'Memuat...'
                : selectedProvinsi
                ? '-- Pilih Kabko --'
                : '-- Pilih Provinsi dulu --'}
            </option>
            {kabkoList.map((item) => (
              <option key={item.id} value={String(item.id)}>
                {item.nama}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Alamat */}
      <div>
        <label className={labelClass}>Alamat *</label>
        <textarea
          className={inputClass}
          name="alamat"
          value={form.alamat}
          onChange={handleChange}
          rows={3}
          placeholder="Alamat lengkap"
          required
        />
      </div>

      {/* Hobi & Foto */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={labelClass}>Hobi</label>
          <input
            className={inputClass}
            type="text"
            name="hobi"
            value={form.hobi}
            onChange={handleChange}
            placeholder="Opsional"
          />
        </div>
        <div>
          <label className={labelClass}>URL Foto</label>
          <input
            className={inputClass}
            type="text"
            name="foto"
            value={form.foto}
            onChange={handleChange}
            placeholder="https://... (opsional)"
          />
        </div>
      </div>

      {/* Tombol */}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-50"
        >
          {loading ? 'Menyimpan...' : isEdit ? 'Update Data' : 'Simpan Data'}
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