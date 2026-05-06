// This route is now handled by /kabko/edit/[id]/page.js
// Redirect legacy ?id= query to dynamic route
import { redirect } from 'next/navigation';

export default async function EditKabkoLegacyPage({ searchParams }) {
  const params = await searchParams;
  if (params?.id) {
    redirect(`/kabko/edit/${params.id}`);
  }
  redirect('/kabko');
}
