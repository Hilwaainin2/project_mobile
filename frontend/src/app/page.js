import Link from 'next/link';

export default function HomePage() {
  return (
    <section className="space-y-6">
      <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <h2 className="mb-2 text-3xl font-bold text-slate-900">
          Data Pendaftaran Peserta
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { href: '/peserta', title: 'Peserta', desc: 'Tambah, edit, hapus data peserta' },
          { href: '/provinsi', title: 'Provinsi', desc: 'Kelola data provinsi' },
          { href: '/kabko', title: 'Kabupaten/Kota', desc: 'Kelola data kabupaten/kota' },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md hover:ring-slate-300"
          >
            <div className="mb-2 text-3xl">{item.emoji}</div>
            <h3 className="font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-1 text-sm text-slate-500">{item.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}