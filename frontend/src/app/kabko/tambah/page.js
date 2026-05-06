import KabkoForm from '../../../components/KabkoForm';

export default function TambahKabkoPage() {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Tambah Kabupaten/Kota</h2>
        <p className="text-sm text-slate-500">
          Isi formulir berikut untuk menambahkan data kabupaten/kota baru.
        </p>
      </div>
      <KabkoForm />
    </section>
  );
}
