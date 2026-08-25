import AppLayout from './AppLayout';
import { societyNav, companyNav } from '@/shared/config/navigation';
import { useAuth } from '@/features/auth/store/authStore';

export default function EntityAppLayout() {
  const { session } = useAuth();
  const isCompany = session?.entityType === 'company';
  return (
    <AppLayout
      navItems={isCompany ? companyNav : societyNav}
      entityLabel={isCompany ? 'Company account' : 'Society account'}
    />
  );
}
