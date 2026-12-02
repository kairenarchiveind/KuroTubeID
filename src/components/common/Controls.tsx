import React, { useId, useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils';
import { DURATION_REDUCED, EASE_ENTER, useAppReducedMotion } from '../../config/transitions';
import { soundManager } from '../../services/soundManager';
import { useAppStore } from '../../store/useAppStore';
import { tx } from '../../i18n';

// Switch Toggle (Accessible <button role="switch">, >=44px target, keyboard & focus-visible)
export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  className?: string;
  testId?: string;
  ariaLabel?: string;
}

export const Switch: React.FC<SwitchProps> = ({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  className = '',
  testId,
  ariaLabel,
}) => {
  const reduced = useAppReducedMotion();
  const language = useAppStore((s) => s.language);
  const labelId = useId();
  const descId = useId();

  const toggle = () => {
    if (disabled) return;
    const nextChecked = !checked;
    if (nextChecked) {
      soundManager.playToggleOn();
    } else {
      soundManager.playToggleOff();
    }
    onChange(nextChecked);
  };

  return (
    <div className={cn('inline-flex items-center gap-3 select-none', disabled ? 'opacity-50' : '', className)}>
      {(label || description) && (
        <div className="flex flex-col min-w-0">
          {label && (
            <span id={labelId} className="text-sm font-medium text-slate-200 font-['KuroFont']">
              {label}
            </span>
          )}
          {description && (
            <span id={descId} className="text-xs text-slate-400">
              {description}
            </span>
          )}
        </div>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={!label ? ariaLabel || (tx(language, "Toggle", "Sakelar")) : undefined}
        aria-labelledby={label ? labelId : undefined}
        aria-describedby={description ? descId : undefined}
        disabled={disabled}
        data-sfx="none"
        data-testid={testId}
        onClick={toggle}
        className={cn(
          'kuro-touch-target min-w-[48px] min-h-[44px] inline-flex items-center justify-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#00040C]',
          disabled ? 'cursor-not-allowed' : 'cursor-pointer'
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'relative inline-flex items-center w-12 h-6.5 rounded-full transition-colors duration-200 p-0.5 border',
            checked
              ? 'bg-gradient-to-r from-[#2596be] to-[#38bdf8] shadow-[0_0_12px_rgba(56,189,248,0.45)] border-[#38bdf8]/50'
              : 'bg-[#1e2638] hover:bg-[#253046] border-[#2e3b56]'
          )}
        >
          <motion.span
            className="w-5 h-5 rounded-full bg-white shadow-md flex items-center justify-center"
            animate={{ x: checked ? 22 : 0 }}
            transition={{
              duration: reduced ? DURATION_REDUCED : 0.18,
              ease: EASE_ENTER,
            }}
          >
            {checked && <span className="w-1.5 h-1.5 rounded-full bg-[#2596be]" />}
          </motion.span>
        </span>
      </button>
    </div>
  );
};

// Checkbox (Accessible <button role="checkbox">, >=44px touch target)
export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  className?: string;
  testId?: string;
  ariaLabel?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onChange,
  label,
  disabled = false,
  className = '',
  testId,
  ariaLabel,
}) => {
  const language = useAppStore((s) => s.language);
  const labelId = useId();
  const handleToggle = () => {
    if (disabled) return;
    const nextChecked = !checked;
    if (nextChecked) soundManager.playToggleOn();
    else soundManager.playToggleOff();
    onChange(nextChecked);
  };

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={!label ? ariaLabel || (tx(language, "Checkbox", "Kotak centang")) : undefined}
      aria-labelledby={label ? labelId : undefined}
      disabled={disabled}
      data-sfx="none"
      data-testid={testId}
      onClick={handleToggle}
      className={cn(
        'kuro-touch-target min-h-[44px] min-w-[44px] inline-flex items-center gap-2.5 select-none rounded-xl px-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]',
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'w-5 h-5 rounded-lg border flex items-center justify-center transition-colors duration-150 shrink-0',
          checked ? 'bg-[#2596be] border-[#2596be] text-white shadow-sm' : 'border-[#2e3b56] bg-[#141824]'
        )}
      >
        {checked && (
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </span>
      {label && (
        <span id={labelId} className="text-sm text-slate-200 font-['KuroFont']">
          {label}
        </span>
      )}
    </button>
  );
};

// RadioGroup (Accessible WAI-ARIA radiogroup with arrow-key roving focus & >=44px options)
export interface RadioOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps<T extends string = string> {
  name?: string;
  label?: string;
  value: T;
  options: RadioOption<T>[];
  onChange: (value: T) => void;
  className?: string;
  testIdPrefix?: string;
}

export function RadioGroup<T extends string = string>({
  label,
  value,
  options,
  onChange,
  className = '',
  testIdPrefix,
}: RadioGroupProps<T>) {
  const language = useAppStore((s) => s.language);
  const groupLabelId = useId();
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const enabledIndices = options
      .map((o, i) => (o.disabled ? -1 : i))
      .filter((i) => i !== -1);
    if (enabledIndices.length === 0) return;

    const pos = enabledIndices.indexOf(idx);
    let nextPos = pos;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      nextPos = (pos + 1) % enabledIndices.length;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      nextPos = (pos - 1 + enabledIndices.length) % enabledIndices.length;
    } else {
      return;
    }

    const nextIdx = enabledIndices[nextPos];
    const nextOption = options[nextIdx];
    if (nextOption) {
      soundManager.playToggleOn();
      onChange(nextOption.value);
      btnRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div
      role="radiogroup"
      aria-labelledby={label ? groupLabelId : undefined}
      aria-label={!label ? (tx(language, "Options", "Opsi")) : undefined}
      className={cn('space-y-2', className)}
    >
      {label && (
        <div id={groupLabelId} className="text-xs font-bold text-slate-300 mb-1.5">
          {label}
        </div>
      )}
      {options.map((opt, idx) => {
        const isSelected = value === opt.value;
        const tabIdx = isSelected || (!options.some((o) => o.value === value) && idx === 0) ? 0 : -1;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={opt.disabled}
            tabIndex={tabIdx}
            data-sfx="none"
            data-testid={testIdPrefix ? `${testIdPrefix}-${opt.value}` : undefined}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            onClick={() => {
              if (!opt.disabled && opt.value !== value) {
                soundManager.playToggleOn();
                onChange(opt.value);
              }
            }}
            className={cn(
              'kuro-touch-target w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]',
              isSelected
                ? 'bg-[#2596be]/20 border-[#38bdf8] text-white'
                : 'bg-[#1a2030] border-[#242e44] text-slate-300 hover:border-slate-500',
              opt.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
            )}
          >
            <div className="min-w-0 flex-1">
              <div className="text-xs sm:text-sm font-semibold">{opt.label}</div>
              {opt.description && (
                <div className="text-[11px] text-slate-400 mt-0.5">{opt.description}</div>
              )}
            </div>
            <span
              aria-hidden="true"
              className={cn(
                'w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0',
                isSelected ? 'border-[#38bdf8]' : 'border-slate-500'
              )}
            >
              {isSelected && <span className="w-2.5 h-2.5 rounded-full bg-[#38bdf8]" />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// Slider (Accessible range input with label binding, valuetext & >=44px target wrapper)
export interface SliderProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (value: number) => void;
  label?: string;
  valueText?: string;
  showValue?: boolean;
  className?: string;
  testId?: string;
}

export const Slider: React.FC<SliderProps> = ({
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  label,
  valueText,
  showValue = true,
  className = '',
  testId,
}) => {
  const language = useAppStore((s) => s.language);
  const inputId = useId();
  const safeSpan = Math.max(1, max - min);
  const percentage = Math.min(100, Math.max(0, Math.round(((value - min) / safeSpan) * 100)));

  return (
    <div className={cn('w-full flex flex-col gap-1.5', className)}>
      {(label || showValue) && (
        <div className="flex justify-between items-center text-xs text-slate-300 font-['KuroFont']">
          {label && (
            <label htmlFor={inputId} className="font-semibold">
              {label}
            </label>
          )}
          {showValue && (
            <span className="text-[#38bdf8] font-bold tabular-nums">{valueText || value}</span>
          )}
        </div>
      )}
      <div className="relative flex items-center min-h-[44px]">
        <input
          id={inputId}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          data-testid={testId}
          aria-label={label || (tx(language, "Slider", "Penggeser"))}
          aria-valuetext={valueText || String(value)}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 bg-[#242e44] rounded-lg appearance-none cursor-pointer accent-[#38bdf8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
          style={{
            background: `linear-gradient(to right, #2596be ${percentage}%, #242e44 ${percentage}%)`,
          }}
        />
      </div>
    </div>
  );
};

// Tabs (Accessible WAI-ARIA tablist with arrow-key navigation & >=44px targets)
export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (id: string) => void;
  variant?: 'line' | 'pill';
  className?: string;
  ariaLabel?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  variant = 'pill',
  className = '',
  ariaLabel,
}) => {
  const language = useAppStore((s) => s.language);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const resolvedAriaLabel = ariaLabel ?? (tx(language, "Tabs", "Tab"));

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (tabs.length === 0) return;
    let nextIdx = idx;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextIdx = (idx + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      nextIdx = (idx - 1 + tabs.length) % tabs.length;
    } else if (e.key === 'Home') {
      e.preventDefault();
      nextIdx = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      nextIdx = tabs.length - 1;
    } else {
      return;
    }
    const nextTab = tabs[nextIdx];
    if (nextTab) {
      onChange(nextTab.id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label={resolvedAriaLabel}
      className={cn(
        'flex items-center gap-1.5 overflow-x-auto no-scrollbar select-none',
        variant === 'pill' ? 'p-1 bg-[#141824]/80 rounded-2xl border border-[#242e44]' : 'border-b border-[#242e44]',
        className
      )}
    >
      {tabs.map((tab, idx) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            data-sfx="regular"
            onKeyDown={(e) => handleKeyDown(e, idx)}
            onClick={() => onChange(tab.id)}
            className={cn(
              "kuro-press kuro-touch-target min-h-[44px] relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap font-['KuroFont'] leading-none text-center outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] cursor-pointer",
              isActive
                ? variant === 'pill'
                  ? 'text-white'
                  : 'text-[#38bdf8]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            )}
          >
            {variant === 'pill' && (
              <span
                aria-hidden="true"
                className={cn(
                  'absolute inset-0 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] shadow-sm transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                )}
              />
            )}
            {variant === 'line' && (
              <span
                aria-hidden="true"
                className={cn(
                  'absolute bottom-0 left-1 right-1 h-0.5 rounded-full bg-[#38bdf8] origin-center transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 pointer-events-none'
                )}
              />
            )}
            {tab.icon && (
              <span className="relative z-10 inline-flex items-center justify-center" aria-hidden="true">
                {tab.icon}
              </span>
            )}
            <span className="relative z-10 inline-flex items-center justify-center leading-none text-center">
              {tab.label}
            </span>
            {tab.badge !== undefined && (
              <span
                className={cn(
                  'relative z-10 inline-flex items-center justify-center leading-none px-1.5 py-0.5 text-[10px] rounded-full',
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-700 text-slate-300'
                )}
              >
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
