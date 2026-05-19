import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import DashboardClient from './client';

export default function DashboardPage() {
  const session = cookies().get('nimbus_session');
  if (!session) redirect('/login');
  const email = decodeURIComponent(session.value);
  return <DashboardClient email={email} />;
}
