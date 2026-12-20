import type { Metadata } from 'next';
import CareersSection from '@/components/careers/CareersSection';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Open studio positions for interior architects, 3D visualizers, turnkey site leads and interns at Design Infinity, Chennai.',
};

export default function CareersPage() {
  return <CareersSection standalone />;
}
