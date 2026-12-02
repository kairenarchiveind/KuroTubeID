import React from 'react';
import {
  Accessibility,
  Bell,
  ChevronRight,
  Clock,
  Download,
  HelpCircle,
  MessageSquare,
  Play,
  Radio,
  SlidersHorizontal,
  Sparkles,
  User,
  Wifi,
} from 'lucide-react';
import { Switch } from '../common/Controls';
import { cn } from '../../utils';

export const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  User,
  Clock,
  Bell,
  MessageSquare,
  SlidersHorizontal,
  Sparkles,
  Play,
  Wifi,
  Download,
  Radio,
  Accessibility,
  HelpCircle,
};

export function formatBytesDisplay(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 MB';
  const gb = bytes / (1024 * 1024 * 1024);
  if (gb >= 1) return `${gb.toFixed(1)} GB`;
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  const kb = bytes / 1024;
  return `${Math.max(1, Math.round(kb))} KB`;
}

export const SettingsCard: React.FC<{
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
}> = ({ title, subtitle, children, className = '', id }) => (
  <section
    id={id}
    className={cn(
      'rounded-2xl border border-[#1e2638] bg-[#0e131e]/95 p-4 sm:p-5 space-y-3.5',
      className
    )}
  >
    {(title || subtitle) && (
      <div className="border-b border-[#1a2234] pb-3">
        {title && <h3 className="text-sm sm:text-base font-semibold text-slate-100">{title}</h3>}
        {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
    )}
    {children}
  </section>
);

export const SettingsToggleRow: React.FC<{
  testId: string;
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  highlighted?: boolean;
  badge?: string;
  disabled?: boolean;
}> = ({ testId, label, description, checked, onChange, highlighted, badge, disabled }) => (
  <div
    id={`row-${testId}`}
    className={cn(
      'flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 transition-colors',
      highlighted
        ? 'border-[#38bdf8] bg-[#2596be]/15 ring-2 ring-[#38bdf8]/40'
        : 'border-[#1a2234] bg-[#090d16]/90 hover:border-[#29354d]'
    )}
  >
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs sm:text-sm font-medium text-slate-100">{label}</span>
        {badge && (
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#2596be]/20 text-[#38bdf8] border border-[#38bdf8]/30">
            {badge}
          </span>
        )}
      </div>
      {description && <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{description}</p>}
    </div>
    <Switch
      checked={checked}
      onChange={onChange}
      ariaLabel={label}
      testId={testId}
      disabled={disabled}
    />
  </div>
);

export const SettingsActionRow: React.FC<{
  testId: string;
  label: string;
  description?: string;
  valueLabel?: string;
  onClick: () => void;
  highlighted?: boolean;
  danger?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
}> = ({ testId, label, description, valueLabel, onClick, highlighted, danger, disabled, icon }) => (
  <button
    type="button"
    id={`row-${testId}`}
    data-testid={testId}
    disabled={disabled}
    onClick={onClick}
    className={cn(
      'kuro-touch-target w-full min-h-[50px] flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]',
      disabled
        ? 'opacity-45 cursor-not-allowed border-[#1a2234] bg-[#090d16]/50'
        : highlighted
          ? 'border-[#38bdf8] bg-[#2596be]/15 ring-2 ring-[#38bdf8]/40 cursor-pointer'
          : danger
            ? 'border-red-500/40 bg-red-500/10 hover:bg-red-500/15 text-red-200 cursor-pointer'
            : 'border-[#1a2234] bg-[#090d16]/90 hover:border-[#29354d] hover:bg-[#131928] cursor-pointer'
    )}
  >
    <div className="flex items-center gap-3 min-w-0 flex-1">
      {icon && (
        <span className="shrink-0 text-slate-300" aria-hidden="true">
          {icon}
        </span>
      )}
      <div className="min-w-0">
        <div className={cn('text-xs sm:text-sm font-medium', danger ? 'text-red-300' : 'text-slate-100')}>
          {label}
        </div>
        {description && <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{description}</p>}
      </div>
    </div>
    <div className="flex items-center gap-2 shrink-0">
      {valueLabel && <span className="text-xs font-medium text-slate-400 max-w-[160px] truncate">{valueLabel}</span>}
      <ChevronRight className="w-4 h-4 text-slate-500" aria-hidden="true" />
    </div>
  </button>
);

export const SettingsSectionGroup: React.FC<{
  title?: string;
  children: React.ReactNode;
  className?: string;
}> = ({ title, children, className = '' }) => (
  <div className={cn('space-y-1.5', className)}>
    {title && (
      <div className="px-1 text-xs font-semibold tracking-wide text-slate-400">
        {title}
      </div>
    )}
    <div className="rounded-2xl border border-[#1e2638] bg-[#0e131e]/95 divide-y divide-[#1a2234] overflow-hidden">
      {children}
    </div>
  </div>
);

export const CompactListActionRow: React.FC<{
  testId?: string;
  label: string;
  subtitle?: string;
  valueLabel?: string;
  trailing?: React.ReactNode;
  hideChevron?: boolean;
  danger?: boolean;
  disabled?: boolean;
  highlighted?: boolean;
  badge?: string;
  onClick?: () => void;
}> = ({
  testId,
  label,
  subtitle,
  valueLabel,
  trailing,
  hideChevron = false,
  danger = false,
  disabled = false,
  highlighted = false,
  badge,
  onClick,
}) => (
  <button
    type="button"
    id={testId ? `row-${testId}` : undefined}
    data-testid={testId}
    disabled={disabled || !onClick}
    onClick={onClick}
    className={cn(
      'kuro-touch-target w-full min-h-[54px] flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38bdf8]',
      highlighted && 'bg-[#2596be]/15 ring-2 ring-inset ring-[#38bdf8]',
      disabled
        ? 'opacity-45 cursor-not-allowed'
        : onClick
          ? 'hover:bg-[#151c2c] active:bg-[#1a2336] cursor-pointer'
          : 'cursor-default'
    )}
  >
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-center gap-2">
        <span className={cn('text-sm font-medium', danger ? 'text-red-300' : 'text-slate-100')}>
          {label}
        </span>
        {badge && (
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#2596be]/20 text-[#38bdf8] border border-[#38bdf8]/30">
            {badge}
          </span>
        )}
      </div>
      {subtitle && <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{subtitle}</p>}
    </div>
    <div className="flex items-center gap-2 shrink-0 max-w-[55%]">
      {trailing}
      {valueLabel && (
        <span className="text-xs sm:text-sm text-slate-400 truncate text-right">{valueLabel}</span>
      )}
      {!hideChevron && <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />}
    </div>
  </button>
);

export const CompactListToggleRow: React.FC<{
  testId: string;
  label: string;
  subtitle?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  highlighted?: boolean;
  badge?: string;
  disabled?: boolean;
  onLabelClick?: () => void;
  extraLinkLabel?: string;
  onExtraLinkClick?: () => void;
}> = ({
  testId,
  label,
  subtitle,
  checked,
  onChange,
  highlighted,
  badge,
  disabled,
  onLabelClick,
  extraLinkLabel,
  onExtraLinkClick,
}) => (
  <div
    id={`row-${testId}`}
    className={cn(
      'flex items-center justify-between gap-3 px-4 py-3 transition-colors',
      highlighted ? 'bg-[#2596be]/15 ring-2 ring-inset ring-[#38bdf8]' : 'hover:bg-[#141a28]/60'
    )}
  >
    <div className="min-w-0 flex-1">
      {onLabelClick ? (
        <button
          type="button"
          onClick={onLabelClick}
          className="text-left w-full cursor-pointer focus:outline-none focus-visible:underline"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-slate-100">{label}</span>
            {badge && (
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#2596be]/20 text-[#38bdf8] border border-[#38bdf8]/30">
                {badge}
              </span>
            )}
          </div>
          {subtitle && <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{subtitle}</p>}
        </button>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-slate-100">{label}</span>
            {badge && (
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#2596be]/20 text-[#38bdf8] border border-[#38bdf8]/30">
                {badge}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
              {subtitle}
              {extraLinkLabel && onExtraLinkClick && (
                <>
                  {' '}
                  <button
                    type="button"
                    onClick={onExtraLinkClick}
                    className="text-[#38bdf8] hover:underline font-medium cursor-pointer"
                  >
                    {extraLinkLabel}
                  </button>
                </>
              )}
            </p>
          )}
        </>
      )}
    </div>
    <Switch
      checked={checked}
      onChange={onChange}
      ariaLabel={label}
      testId={testId}
      disabled={disabled}
    />
  </div>
);
