import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'Data Pendaftaran Peserta'
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-50 text-slate-800">
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}