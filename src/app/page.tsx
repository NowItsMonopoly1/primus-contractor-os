import { redirect } from 'next/navigation';

export default function Home() {
  // change destination if you prefer '/wallets' or '/analytics'
  redirect('/dashboard/alpha');
  return null;
}
