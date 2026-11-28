import HomePage from '@/components/HomePage';
import { pageMetadata } from '@/lib/content';

export const metadata = pageMetadata('ko');

export default function Page() {
  return <HomePage lang="ko" />;
}
