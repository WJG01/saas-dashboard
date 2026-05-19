import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

export default function Home() {
  const session = cookies().get('nimbus_session');
  redirect(session ? '/dashboard' : '/login');
}
