'use client';

import React, { useState, forwardRef } from 'react';
import { Eye, EyeOff, Loader2, Check } from 'lucide-react';

// ============================================================================
// Button (Primary / Secondary / Tertiary / Destructive)
// ============================================================================
export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--primary)] hover:bg-[var(--primary-hover)] active:bg-[var(--primary-active)] text-white border border-transparent shadow-sm',
  secondary:
    'bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-900 border border-slate-300 shadow-sm',
  tertiary:
    'bg-transparent hover:bg-slate-100 active:bg-slate-200 text-slate-700 hover:text-slate-900 border border-transparent',
  destructive:
    'bg-[#B91C1C] hover:bg-[#991B1B] active:bg-[#7F1D1D] text-white border border-transparent shadow-sm',
};

const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-sm rounded-[10px] gap-1.5',
  md: 'h-12 px-5 text-[15px] rounded-[12px] gap-2',
  lg: 'h-14 px-7 text-base rounded-[12px] gap-2.5',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      disabled,
      fullWidth = false,
      leftIcon,
      rightIcon,
      className = '',
      children,
      type = 'button',
      ...rest
    },
    ref
  ) => {
    const isDisabled = disabled || loading;
    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={`inline-flex items-center justify-center font-semibold transition-colors duration-[180ms] ease-out whitespace-nowrap select-none disabled:opacity-55 disabled:cursor-not-allowed ${
          BUTTON_VARIANTS[variant]
        } ${BUTTON_SIZES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
        {...rest}
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" /> : leftIcon}
        <span>{children}</span>
        {!loading && rightIcon}
      </button>
    );
  }
);
Button.displayName = 'Button';

// ============================================================================
// IconButton (>= 44x44px touch target)
// ============================================================================
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: 'default' | 'primary' | 'subtle' | 'danger';
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ label, variant = 'default', className = '', children, type = 'button', ...rest }, ref) => {
    const styles: Record<string, string> = {
      default: 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900',
      primary: 'bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)]',
      subtle: 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900',
      danger: 'bg-[#FEF2F2] text-[#B91C1C] hover:bg-red-100 border border-red-200',
    };
    return (
      <button
        ref={ref}
        type={type}
        aria-label={label}
        title={label}
        className={`inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[12px] transition-colors duration-[180ms] disabled:opacity-50 ${styles[variant]} ${className}`}
        {...rest}
      >
        {children}
      </button>
    );
  }
);
IconButton.displayName = 'IconButton';

// ============================================================================
// Field wrapper (label permanent + helper + error)
// ============================================================================
interface FieldShellProps {
  id?: string;
  label?: string;
  helper?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function FieldShell({ id, label, helper, error, required, children, className = '' }: FieldShellProps) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-slate-800">
          {label}
          {required && (
            <span className="text-[#B91C1C] ms-1" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      {children}
      {error ? (
        <p id={id ? `${id}-error` : undefined} role="alert" className="text-xs font-medium text-[#B91C1C]">
          {error}
        </p>
      ) : helper ? (
        <p id={id ? `${id}-help` : undefined} className="text-xs text-slate-500">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

const inputBaseClass =
  'w-full h-12 rounded-[12px] border border-[#64748B] bg-white px-4 text-base text-slate-900 placeholder:text-slate-400 transition-colors duration-[150ms] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed';

// ============================================================================
// Input
// ============================================================================
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ id, label, helper, error, required, leftIcon, rightSlot, className = '', ...rest }, ref) => {
    const describedBy = error ? `${id}-error` : helper ? `${id}-help` : undefined;
    return (
      <FieldShell id={id} label={label} helper={helper} error={error} required={required}>
        <div className="relative flex items-center">
          {leftIcon && (
            <span className="absolute start-3.5 text-slate-500 pointer-events-none" aria-hidden="true">
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            id={id}
            required={required}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={id ? describedBy : undefined}
            className={`${inputBaseClass} ${leftIcon ? 'ps-11' : ''} ${rightSlot ? 'pe-12' : ''} ${
              error ? 'border-[#B91C1C] focus:border-[#B91C1C] focus:ring-red-500/20' : ''
            } ${className}`}
            {...rest}
          />
          {rightSlot && <div className="absolute end-2 flex items-center">{rightSlot}</div>}
        </div>
      </FieldShell>
    );
  }
);
Input.displayName = 'Input';

// ============================================================================
// PasswordInput
// ============================================================================
export const PasswordInput = forwardRef<HTMLInputElement, Omit<InputProps, 'type' | 'rightSlot'>>((props, ref) => {
  const [visible, setVisible] = useState(false);
  return (
    <Input
      ref={ref}
      type={visible ? 'text' : 'password'}
      rightSlot={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100"
        >
          {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      }
      {...props}
    />
  );
});
PasswordInput.displayName = 'PasswordInput';

// ============================================================================
// PhoneInput (clavier numérique, dir="ltr" forcé pour les numéros 05/06/07)
// ============================================================================
export const PhoneInput = forwardRef<HTMLInputElement, Omit<InputProps, 'type' | 'inputMode'>>((props, ref) => (
  <Input
    ref={ref}
    type="tel"
    inputMode="numeric"
    autoComplete="tel"
    dir="ltr"
    className={`tabular-nums text-start ${props.className || ''}`}
    {...props}
  />
));
PhoneInput.displayName = 'PhoneInput';

// ============================================================================
// Textarea
// ============================================================================
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helper?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ id, label, helper, error, required, className = '', ...rest }, ref) => (
    <FieldShell id={id} label={label} helper={helper} error={error} required={required}>
      <textarea
        ref={ref}
        id={id}
        required={required}
        aria-invalid={Boolean(error) || undefined}
        className={`w-full min-h-[108px] rounded-[12px] border border-[#64748B] bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 disabled:bg-slate-100 ${
          error ? 'border-[#B91C1C]' : ''
        } ${className}`}
        {...rest}
      />
    </FieldShell>
  )
);
Textarea.displayName = 'Textarea';

// ============================================================================
// Select
// ============================================================================
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helper?: string;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ id, label, helper, error, required, className = '', children, ...rest }, ref) => (
    <FieldShell id={id} label={label} helper={helper} error={error} required={required}>
      <select
        ref={ref}
        id={id}
        required={required}
        aria-invalid={Boolean(error) || undefined}
        className={`${inputBaseClass} pe-9 ${error ? 'border-[#B91C1C]' : ''} ${className}`}
        {...rest}
      >
        {children}
      </select>
    </FieldShell>
  )
);
Select.displayName = 'Select';

// ============================================================================
// Checkbox
// ============================================================================
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: React.ReactNode;
  error?: string;
}

export function Checkbox({ id, label, error, className = '', checked, onChange, ...rest }: CheckboxProps) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className={`flex items-start gap-3 cursor-pointer select-none ${className}`}>
        <span className="relative flex items-center justify-center w-5 h-5 mt-0.5 shrink-0">
          <input
            id={id}
            type="checkbox"
            checked={checked}
            onChange={onChange}
            className="peer sr-only"
            {...rest}
          />
          <span className="w-5 h-5 rounded-[6px] border border-[#64748B] bg-white peer-checked:bg-[var(--primary)] peer-checked:border-[var(--primary)] peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--primary)]/30 transition-colors flex items-center justify-center">
            {checked && <Check className="w-3.5 h-3.5 text-white stroke-[3]" aria-hidden="true" />}
          </span>
        </span>
        <span className="text-sm text-slate-700 leading-snug">{label}</span>
      </label>
      {error && (
        <p role="alert" className="text-xs font-medium text-[#B91C1C] ps-8">
          {error}
        </p>
      )}
    </div>
  );
}

// ============================================================================
// RadioButton
// ============================================================================
export interface RadioButtonProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: React.ReactNode;
  description?: string;
}

export function RadioButton({ id, label, description, className = '', checked, ...rest }: RadioButtonProps) {
  return (
    <label
      htmlFor={id}
      className={`flex items-start gap-3 p-3.5 rounded-[12px] border cursor-pointer transition-colors ${
        checked ? 'border-[var(--primary)] bg-[var(--primary-subtle)]' : 'border-slate-200 bg-white hover:border-slate-300'
      } ${className}`}
    >
      <input id={id} type="radio" checked={checked} className="mt-1 accent-[#047857]" {...rest} />
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-slate-900">{label}</span>
        {description && <span className="block text-xs text-slate-600 mt-0.5">{description}</span>}
      </span>
    </label>
  );
}

// ============================================================================
// Switch
// ============================================================================
export interface SwitchProps {
  id?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}

export function Switch({ id, checked, onChange, label, description, disabled }: SwitchProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <label htmlFor={id} className="text-sm font-medium text-slate-900 cursor-pointer">
          {label}
        </label>
        {description && <p className="text-xs text-slate-500">{description}</p>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-7 w-12 shrink-0 rounded-full border-2 border-transparent transition-colors duration-[180ms] disabled:opacity-50 ${
          checked ? 'bg-[var(--primary)]' : 'bg-slate-300'
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-6 w-6 rounded-full bg-white shadow transform transition-transform duration-[180ms] ${
            checked ? 'translate-x-5 rtl:-translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}

// ============================================================================
// Slider
// ============================================================================
export interface SliderProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  displayValue?: string;
  onChange: (value: number) => void;
  helper?: string;
}

export function Slider({ id, label, value, min, max, step = 1, displayValue, onChange, helper }: SliderProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium text-slate-800">
          {label}
        </label>
        <span className="text-sm font-semibold text-slate-900 tabular-nums">{displayValue ?? value}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="fdz-slider"
      />
      {helper && <p className="text-xs text-slate-500">{helper}</p>}
    </div>
  );
}

// ============================================================================
// Badge
// ============================================================================
export type BadgeTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'brand';

export function Badge({
  tone = 'neutral',
  className = '',
  children,
}: {
  tone?: BadgeTone;
  className?: string;
  children: React.ReactNode;
}) {
  const tones: Record<BadgeTone, string> = {
    neutral: 'bg-[#F1F5F9] text-[#475569] border-slate-200',
    success: 'bg-[#ECFDF5] text-[#047857] border-emerald-200',
    warning: 'bg-[#FFFBEB] text-[#92400E] border-amber-200',
    danger: 'bg-[#FEF2F2] text-[#B91C1C] border-red-200',
    info: 'bg-[#EFF6FF] text-[#1D4ED8] border-blue-200',
    brand: 'bg-[#D1FAE5] text-[#064E3B] border-emerald-200',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border whitespace-nowrap ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

// ============================================================================
// Avatar
// ============================================================================
export function Avatar({ name, src, size = 'md' }: { name: string; src?: string; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-12 h-12 text-base' };
  const initials = (name || 'F')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`${sizes[size]} rounded-full object-cover border border-slate-200 shrink-0`}
      />
    );
  }
  return (
    <span
      aria-label={name}
      className={`${sizes[size]} rounded-full bg-[#ECFDF5] text-[#047857] border border-emerald-200 font-semibold inline-flex items-center justify-center shrink-0`}
    >
      {initials}
    </span>
  );
}

// ============================================================================
// Tooltip
// ============================================================================
export function Tooltip({ text, children }: { text: string; children: React.ReactNode }) {
  return (
    <span className="relative group inline-flex items-center">
      {children}
      <span
        role="tooltip"
        className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-[150ms] absolute bottom-full mb-2 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 z-30 w-max max-w-[220px] rounded-[8px] bg-slate-900 text-white text-xs px-2.5 py-1.5 shadow-md"
      >
        {text}
      </span>
    </span>
  );
}

// ============================================================================
// Divider, Skeleton, Spinner, ProgressBar
// ============================================================================
export function Divider({ className = '' }: { className?: string }) {
  return <hr className={`border-0 border-t border-slate-200 ${className}`} />;
}

export function Skeleton({ className = 'h-4 w-full' }: { className?: string }) {
  return <div className={`animate-pulse rounded-[8px] bg-slate-200/80 ${className}`} aria-hidden="true" />;
}

export function Spinner({ size = 'md', label = 'Chargement...' }: { size?: 'sm' | 'md' | 'lg'; label?: string }) {
  const s = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-8 h-8' : 'w-6 h-6';
  return (
    <span role="status" aria-label={label} className="inline-flex items-center gap-2 text-sm text-slate-600">
      <Loader2 className={`${s} animate-spin text-[var(--primary)]`} aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </span>
  );
}

export function ProgressBar({
  value,
  max = 100,
  tone = 'success',
  label,
}: {
  value: number;
  max?: number;
  tone?: 'success' | 'warning' | 'danger';
  label?: string;
}) {
  const pct = max > 0 ? Math.max(0, Math.min(100, Math.round((value / max) * 100))) : 0;
  const barColor =
    tone === 'danger' ? 'bg-[#B91C1C]' : tone === 'warning' ? 'bg-amber-600' : 'bg-[var(--primary)]';
  return (
    <div
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden"
    >
      <div
        className={`h-full rounded-full transition-all duration-[280ms] ${barColor}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
