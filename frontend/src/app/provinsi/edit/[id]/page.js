import { getProvinsiById } from '../../../../lib/api';
import ProvinsiForm from '../../../../components/ProvinsiForm';

export default async function EditProvinsiPage({ params }) {
  const { id } = await params;

  let data = null;
  let error = null;

  try {
    data = await getProvinsiById(id);
  } catch (err) {
    error = err.message;
  }

  if (error || !data) {
    return (
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Edit Provinsi</h2>
        <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
          ⚠️ Data provinsi tidak ditemukan: {error}
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">✏️ Edit Provinsi</h2>
        <p className="text-sm text-slate-500">
          Mengubah data provinsi: <strong>{data.nama}</strong>
        </p>
      </div>
      <ProvinsiForm initialData={data} isEdit={true} />
    </section>
  );
}
