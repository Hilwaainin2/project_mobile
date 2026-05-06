'use client';

import { useState } from 'react';
import Link from 'next/link';
import { deletePeserta } from '../lib/api';

function formatTanggal(tgl) {
  if (!tgl) return '-';
  const d = new Date(tgl);
  if (isNaN(d)) return tgl;
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });
}

function formatJK(jk) {
  if (jk === 1 || jk === '1') return 'Laki-laki';
  if (jk === 2 || jk === '2') return 'Perempuan';
  return jk || '-';
}

export default function PesertaTable({ data }) {
  const [confirmId, setConfirmId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  async function handleDelete(id) {
    setDeleting(true);
    try {
      await deletePeserta(id);
      window.location.reload();
    } catch (error) {
      alert('Gagal menghapus: ' + error.message);
      setDeleting(false);
      setConfirmId(null);
    }
  }

  return (
    <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-100 text-slate-700">
          <tr>
            <th className="px-4 py-3 text-left font-semibold">No</th>
            <th className="px-4 py-3 text-left font-semibold">Nama</th>
            <th className="px-4 py-3 text-left font-semibold">Tempat Lahir</th>
            <th className="px-4 py-3 text-left font-semibold">Tanggal Lahir</th>
            <th className="px-4 py-3 text-left font-semibold">JK</th>
            <th className="px-4 py-3 text-left font-semibold">Telepon</th>
            <th className="px-4 py-3 text-left font-semibold">Kabko</th>
            <th className="px-4 py-3 text-left font-semibold">Provinsi</th>
            <th className="px-4 py-3 text-left font-semibold">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 && (
            <tr>
              <td colSpan="9" className="px-4 py-8 text-center text-slate-400">
                Belum ada data peserta.
              </td>
            </tr>
          )}
          {data.map((item, idx) => (
            <tr key={item.id} className="border-t border-slate-100 hover:bg-slate-50">
              <td className="px-4 py-3 text-slate-400">{idx + 1}</td>
              <td className="px-4 py-3 font-medium text-slate-900">{item.nama}</td>
              <td className="px-4 py-3 text-slate-600">{item.tempatlahir || '-'}</td>
              <td className="px-4 py-3 text-slate-600">{formatTanggal(item.tanggallahir)}</td>
              <td className="px-4 py-3 text-slate-600">{formatJK(item.jk)}</td>
              <td className="px-4 py-3 text-slate-600">{item.telepon || '-'}</td>
              <td className="px-4 py-3">
                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
                  {item.nama_kabko || '-'}
                </span>
              </td>
              <td className="px-4 py-3">
                <span className="rounded-full bg-purple-50 px-2 py-0.5 text-xs font-medium text-purple-700">
                  {item.nama_provinsi || '-'}
                </span>
              </td>
              <td className="px-4 py-3">
                {confirmId === item.id ? (
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-slate-600 mr-1">Yakin?</span>
                    <button
                      onClick={() => handleDelete(item.id)}
                      disabled={deleting}
                      className="rounded-lg bg-red-600 px-2 py-1 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                    >
                      {deleting ? '...' : 'Ya'}
                    </button>
                    <button
                      onClick={() => setConfirmId(null)}
                      disabled={deleting}
                      className="rounded-lg bg-slate-200 px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-300 disabled:opacity-50"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Link
                      href={`/peserta/edit/${item.id}`}
                      className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-600"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => setConfirmId(item.id)}
                      className="rounded-lg bg-red-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-600"
                    >
                      Hapus
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}