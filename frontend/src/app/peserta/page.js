import Link from 'next/link';
import { getPeserta } from '../../lib/api';
import PesertaTable from '../../components/PesertaTable';

export default async function PesertaPage() {
  let data = [];
  let error = null;

  try {
    data = await getPeserta();
  } catch (err) {
    error = err.message;
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900"> Data Pendaftaran Peserta</h2>
          <p className="text-sm text-slate-500">
            Total {data.length} peserta terdaftar
          </p>
        </div>
        <Link
          href="/peserta/tambah"
          className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
        >
          ＋ Tambah Peserta
        </Link>
      </div>

      {error ? (
        <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
          Gagal memuat data: {error}. Pastikan backend berjalan di port 3000.
        </div>
      ) : (
        <PesertaTable data={data} />
      )}
    </section>
  );
}