'use client';

import { useState } from 'react';
import Link from 'next/link';
import { deleteKabko } from '../lib/api';

export default function KabkoTable({ data }) {
  const [confirmId, setConfirmId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  async function handleDelete(id) {
    setDeleting(true);
    try {
      await deleteKabko(id);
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
            <th className="px-4 py-3 text-left font-semibold">ID</th>
            <th className="px-4 py-3 text-left font-semibold">Nama Kabko</th>
            <th className="px-4 py-3 text-left font-semibold">Provinsi</th>
            <th className="px-4 py-3 text-left font-semibold">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 && (
            <tr>
              <td colSpan="5" className="px-4 py-8 text-center text-slate-400">
                Belum ada data kabko.
              </td>
            </tr>
          )}
          {data.map((item, idx) => (
            <tr key={item.id} className="border-t border-slate-100 hover:bg-slate-50">
              <td className="px-4 py-3 text-slate-400">{idx + 1}</td>
              <td className="px-4 py-3 text-slate-400">{item.id}</td>
              <td className="px-4 py-3 font-medium text-slate-900">{item.nama}</td>
              <td className="px-4 py-3">
                <span className="rounded-full bg-purple-50 px-2 py-0.5 text-xs font-medium text-purple-700">
                  {item.nama_provinsi || '-'}
                </span>
              </td>
              <td className="px-4 py-3">
                {confirmId === item.id ? (
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-slate-600 mr-1">Yakin hapus?</span>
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
                      href={`/kabko/edit/${item.id}`}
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
