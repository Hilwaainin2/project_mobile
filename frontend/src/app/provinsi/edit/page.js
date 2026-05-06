// This route is now handled by /provinsi/edit/[id]/page.js
// Redirect legacy ?id= query to dynamic route
import { redirect } from 'next/navigation';

export default async function EditProvinsiLegacyPage({ searchParams }) {
  const params = await searchParams;
  if (params?.id) {
    redirect(`/provinsi/edit/${params.id}`);
  }
  redirect('/provinsi');
}
