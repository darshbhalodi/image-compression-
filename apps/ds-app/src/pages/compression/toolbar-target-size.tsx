import { memo } from 'react';
import { Target } from 'lucide-react';
import { useI18n } from '@/i18n';
import useSettingsStore from '@/store/settings';
import useSelector from '@/hooks/useSelector';
import useCompressionStore from '@/store/compression';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
} from '@/components/ui/select';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { SettingsKey, TARGET_SIZE_PRESETS, TargetSizeUnit } from '@/constants';
import { formatTargetSize } from '@/utils';
import { openSettingsWindow } from '@/utils/window';
import { cn } from '@/lib/utils';

const OFF = 'off';
const CUSTOM = 'custom';
const toKey = (value: number, unit: TargetSizeUnit) => `${value}|${unit}`;

/** Quick picker for the target file size, shown in the compression toolbar. */
function ToolbarTargetSize() {
  const t = useI18n();
  const { inCompressing } = useCompressionStore(useSelector(['inCompressing']));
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

  const current = enable ? toKey(value, unit) : OFF;
  const isPreset = TARGET_SIZE_PRESETS.some((p) => p.value === value && p.unit === unit);

  const handleChange = async (next: string) => {
    if (next === OFF) {
      await set(SettingsKey.CompressionTargetSizeEnable, false);
    } else if (next === CUSTOM) {
      openSettingsWindow({ subpath: 'compression', hash: 'target-size' });
    } else {
      const [v, u] = next.split('|');
      await set(SettingsKey.CompressionTargetSizeValue, Number(v));
      await set(SettingsKey.CompressionTargetSizeUnit, u);
      await set(SettingsKey.CompressionTargetSizeEnable, true);
    }
  };

  return (
    <Select value={current} onValueChange={handleChange} disabled={inCompressing}>
      <Tooltip>
        <TooltipTrigger asChild>
          <SelectTrigger
            className={cn(
              'h-8 w-auto gap-1.5 border-none px-2 text-xs shadow-none',
              enable && 'text-brand-orange',
            )}
          >
            <Target className='h-4 w-4' />
            <span className='whitespace-nowrap'>
              {enable
                ? `≤ ${formatTargetSize(value, unit)}`
                : t('page.compression.target_size.any')}
            </span>
          </SelectTrigger>
        </TooltipTrigger>
        <TooltipContent side='top'>{t('settings.compression.target_size.title')}</TooltipContent>
      </Tooltip>
      <SelectContent>
        <SelectGroup>
          <SelectItem value={OFF}>{t('page.compression.target_size.off')}</SelectItem>
          <SelectSeparator />
          {TARGET_SIZE_PRESETS.map((p) => (
            <SelectItem key={toKey(p.value, p.unit)} value={toKey(p.value, p.unit)}>
              ≤ {formatTargetSize(p.value, p.unit)}
            </SelectItem>
          ))}
          {!isPreset && (
            <SelectItem value={toKey(value, unit)}>≤ {formatTargetSize(value, unit)}</SelectItem>
          )}
          <SelectSeparator />
          <SelectItem value={CUSTOM}>{t('page.compression.target_size.custom')}</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export default memo(ToolbarTargetSize);
