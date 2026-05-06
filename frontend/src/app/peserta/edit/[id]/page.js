import { getPesertaById } from '../../../../lib/api';
import PesertaForm from '../../../../components/PesertaForm';

export default async function EditPesertaPage({ params }) {
  const { id } = await params;

  let data = null;
  let error = null;

  try {
    data = await getPesertaById(id);
  } catch (err) {
    error = err.message;
  }

  if (error || !data) {
    return (
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Edit Peserta</h2>
        <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
          ⚠️ Data peserta tidak ditemukan: {error}
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">✏️ Edit Peserta</h2>
        <p className="text-sm text-slate-500">
          Mengubah data peserta: <strong>{data.nama}</strong>
        </p>
      </div>
      <PesertaForm initialData={data} isEdit={true} />
    </section>
  );
}