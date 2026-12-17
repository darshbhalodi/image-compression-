import { memo } from 'react';
import { useI18n } from '@/i18n';
import SettingItem from '../setting-item';
import { Button } from '@/components/ui/button';
import { ChevronRight, Globe } from 'lucide-react';
import { useReport } from '@/hooks/useReport';
import { COMPANY_URL } from '@/constants';

function SettingsAboutDetail() {
  const t = useI18n();
  const r = useReport();

  return (
    <SettingItem
      title={
        <div className='flex items-center gap-2'>
          <Globe className='h-4 w-4' />
          <span>{t('settings.about.detail.title')}</span>
        </div>
      }
      description={t('settings.about.detail.description')}
    >
      <a href={COMPANY_URL} target='_blank' onClick={() => r('website_click')}>
        <Button size='icon' variant='link'>
          <ChevronRight className='h-4 w-4' />
        </Button>
      </a>
    </SettingItem>
  );
}

export default memo(SettingsAboutDetail);
