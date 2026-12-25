import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/auth';
import { getProducts } from '@/lib/products';
import { getQuotes } from '@/lib/quotes';
import AdminDashboardClient from '@/components/AdminDashboardClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Admin Dashboard — Fitera Sports',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }

  const [products, quotes] = await Promise.all([getProducts(), getQuotes()]);
  return (
    <AdminDashboardClient
      initialProducts={products}
      initialQuotes={quotes}
      username={session.username || 'admin'}
    />
  );
}
