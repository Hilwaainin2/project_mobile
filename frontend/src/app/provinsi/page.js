import Link from 'next/link';
import { getProvinsi } from '../../lib/api';
import ProvinsiTable from '../../components/ProvinsiTable';

export default async function ProvinsiPage() {
  let data = [];
  let error = null;

  try {
    data = await getProvinsi();
  } catch (err) {
    error = err.message;
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">🗺️ Daftar Provinsi</h2>
          <p className="text-sm text-slate-500">Total {data.length} provinsi terdaftar</p>
        </div>
        <Link
          href="/provinsi/tambah"
          className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
        >
          ＋ Tambah Provinsi
        </Link>
      </div>

      {error ? (
        <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
          ⚠️ Gagal memuat data: {error}
        </div>
      ) : (
        <ProvinsiTable data={data} />
      )}
    </section>
  );
}
