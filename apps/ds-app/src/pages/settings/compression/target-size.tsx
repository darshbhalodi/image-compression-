import { memo, useEffect, useState } from 'react';
import { useI18n } from '@/i18n';
import useSettingsStore from '@/store/settings';
import useSelector from '@/hooks/useSelector';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { SettingsKey, TargetSizeUnit } from '@/constants';
import SettingItem from '../setting-item';

export default memo(function SettingsCompressionTargetSize() {
  const t = useI18n();
  const {
    compression_target_size_enable: enable,
    compression_target_size_value: value,
    compression_target_size_unit: unit,
    set,
  } = useSettingsStore(
    useSelector([
      SettingsKey.CompressionTargetSizeEnable,
      SettingsKey.CompressionTargetSizeValue,
      SettingsKey.CompressionTargetSizeUnit,
      'set',
    ]),
  );
  // Keep the typed text separately so values like "1." can be typed.
  const [text, setText] = useState(String(value));
  useEffect(() => setText(String(value)), [value]);

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
    const next = Number(e.target.value);
    if (Number.isFinite(next) && next > 0) {
      set(SettingsKey.CompressionTargetSizeValue, next);
    }
  };

  return (
    <SettingItem
      id={SettingsKey.CompressionTargetSizeEnable}
      title={
        <>
          <span>{t('settings.compression.target_size.title')}</span>
          <Badge variant='third'>{t('settings.compression.mode.option.local')}</Badge>
        </>
      }
      titleClassName='flex flex-row items-center gap-x-2'
      description={t('settings.compression.target_size.description')}
    >
      <div className='flex items-center gap-x-2'>
        <Switch
          checked={enable}
          onCheckedChange={(checked) => set(SettingsKey.CompressionTargetSizeEnable, checked)}
        />
        <Input
          type='number'
          value={text}
          onChange={handleValueChange}
          onBlur={() => setText(String(value))}
          className='h-7 w-[90px]'
          min={unit === TargetSizeUnit.MB ? 0.1 : 1}
          step={unit === TargetSizeUnit.MB ? 0.1 : 10}
          disabled={!enable}
        />
        <Select
          value={unit}
          onValueChange={(next) => set(SettingsKey.CompressionTargetSizeUnit, next)}
          disabled={!enable}
        >
          <SelectTrigger className='h-7 w-[72px]'>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value={TargetSizeUnit.KB}>KB</SelectItem>
              <SelectItem value={TargetSizeUnit.MB}>MB</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </SettingItem>
  );
});
