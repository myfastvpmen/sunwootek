import { redirect } from 'next/navigation';

// English is now the default page at "/". Keep old /en links working.
export default function Page() {
  redirect('/');
}
