'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { QRCodeSVG } from 'qrcode.react';
import {
  Search,
  ChevronDown,
  ChevronRight,
  X,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Info,
  Upload,
} from 'lucide-react';
import { Button } from './primitives';

// ============================================================================
// Card, FeatureCard, StatCard, PricingCard
// ============================================================================
export function Card({
  children,
  className = '',
  interactive = false,
}: {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div
      className={`bg-white border border-slate-200 rounded-[16px] p-6 ${
        interactive ? 'fdz-card-elevated cursor-pointer' : 'shadow-sm'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function FeatureCard({
  icon,
  title,
  description,
  className = '',
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <Card className={`h-full flex flex-col gap-3 ${className}`}>
      <div className="w-10 h-10 rounded-[12px] bg-[#ECFDF5] text-[#047857] flex items-center justify-center shrink-0">
        {icon}
      </div>
      <h3 className="text-[18px] font-semibold text-slate-900 leading-snug">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
    </Card>
  );
}

export function StatCard({
  label,
  value,
  meta,
  icon,
}: {
  label: string;
  value: string | number;
  meta?: string;
  icon?: React.ReactNode;
}) {
  return (
    <Card className="p-5 flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-slate-600">{label}</span>
        {icon && <span className="text-[#047857]">{icon}</span>}
      </div>
      <div className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums tracking-tight">{value}</div>
      {meta && <p className="text-xs text-slate-500">{meta}</p>}
    </Card>
  );
}

export function PricingCard({
  title,
  price,
  period,
  description,
  features,
  cta,
  badge,
  highlighted = false,
}: {
  title: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: React.ReactNode;
  badge?: string;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`rounded-[20px] p-6 sm:p-8 flex flex-col gap-6 ${
        highlighted
          ? 'bg-white border-2 border-[var(--primary)] shadow-lg'
          : 'bg-white border border-slate-200 shadow-sm'
      }`}
    >
      <div className="space-y-2">
        {badge && (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#ECFDF5] text-[#047857]">
            {badge}
          </span>
        )}
        <h3 className="text-xl font-bold text-slate-900">{title}</h3>
        <div className="flex items-baseline gap-2 pt-1">
          <span className="text-3xl sm:text-4xl font-bold text-slate-900 tabular-nums" dir="ltr">
            {price}
          </span>
          <span className="text-sm font-medium text-slate-600">{period}</span>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
      </div>
      <ul className="space-y-3 border-y border-slate-200 py-5">
        {features.map((feat, idx) => (
          <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
            <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{feat}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto">{cta}</div>
    </div>
  );
}

// ============================================================================
// SearchBar
// ============================================================================
export function SearchBar({
  value,
  onChange,
  placeholder,
  label = 'Rechercher',
  className = '',
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label?: string;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <label className="sr-only">{label}</label>
      <Search className="w-4 h-4 text-slate-500 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
      <input
        type="text"
        role="searchbox"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className="w-full h-12 rounded-[12px] border border-[#64748B] bg-white ps-10 pe-10 text-base text-slate-900 placeholder:text-slate-400 focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Effacer la recherche"
          className="absolute end-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

// ============================================================================
// Tabs
// ============================================================================
export interface TabItem<T extends string> {
  id: T;
  label: string;
  icon?: React.ReactNode;
}

export function Tabs<T extends string>({
  items,
  activeId,
  onChange,
  ariaLabel = 'Onglets',
}: {
  items: TabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex flex-wrap gap-1 p-1 rounded-[12px] bg-[#F1F5F9] border border-slate-200"
    >
      {items.map((item) => {
        const selected = item.id === activeId;
        return (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={selected}
            onClick={() => onChange(item.id)}
            className={`inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-[9px] text-sm font-semibold transition-all duration-[180ms] ${
              selected
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ============================================================================
// Accordion
// ============================================================================
export interface AccordionEntry {
  id: string;
  question: string;
  answer: string;
}

export function Accordion({ items }: { items: AccordionEntry[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  return (
    <div className="divide-y divide-slate-200 border border-slate-200 rounded-[16px] bg-white overflow-hidden">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              id={`acc-btn-${item.id}`}
              aria-expanded={isOpen}
              aria-controls={`acc-panel-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start hover:bg-slate-50 transition-colors"
            >
              <span className="text-[15px] sm:text-base font-semibold text-slate-900">{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-[200ms] ${
                  isOpen ? 'rotate-180 text-[var(--primary)]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                id={`acc-panel-${item.id}`}
                role="region"
                aria-labelledby={`acc-btn-${item.id}`}
                className="px-5 pb-5 text-sm sm:text-[15px] text-slate-600 leading-relaxed"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ============================================================================
// Breadcrumb
// ============================================================================
export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-600">
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 rtl:rotate-180" aria-hidden="true" />}
          {item.href && idx < items.length - 1 ? (
            <Link href={item.href} className="hover:text-[var(--primary)] font-medium">
              {item.label}
            </Link>
          ) : (
            <span className="text-slate-900 font-semibold">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}

// ============================================================================
// Alert
// ============================================================================
export type AlertTone = 'success' | 'warning' | 'danger' | 'info';

export function Alert({
  tone = 'info',
  title,
  children,
  className = '',
}: {
  tone?: AlertTone;
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<AlertTone, { box: string; icon: React.ReactNode }> = {
    success: {
      box: 'bg-[#ECFDF5] border-emerald-200 text-[#064E3B]',
      icon: <CheckCircle2 className="w-5 h-5 text-[#047857] shrink-0 mt-0.5" aria-hidden="true" />,
    },
    warning: {
      box: 'bg-[#FFFBEB] border-amber-300 text-[#92400E]',
      icon: <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />,
    },
    danger: {
      box: 'bg-[#FEF2F2] border-red-200 text-[#B91C1C]',
      icon: <AlertCircle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />,
    },
    info: {
      box: 'bg-[#EFF6FF] border-blue-200 text-[#1D4ED8]',
      icon: <Info className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />,
    },
  };
  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      className={`flex items-start gap-3 p-4 rounded-[12px] border text-sm leading-relaxed ${styles[tone].box} ${className}`}
    >
      {styles[tone].icon}
      <div className="min-w-0 space-y-1">
        {title && <p className="font-semibold">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}

// ============================================================================
// Modal, BottomSheet & ConfirmationDialog
// ============================================================================
export function Modal({
  open,
  onClose,
  title,
  children,
  size = 'md',
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;
  const maxW = size === 'sm' ? 'max-w-md' : size === 'lg' ? 'max-w-3xl' : 'max-w-xl';

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${maxW} bg-white rounded-t-[20px] sm:rounded-[20px] border border-slate-200 shadow-xl max-h-[90vh] overflow-y-auto`}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-slate-200 sticky top-0 bg-white">
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-[10px] text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export function BottomSheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/50 flex items-end justify-center" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="w-full bg-white rounded-t-[24px] border-t border-slate-200 shadow-xl p-5 pb-safe max-h-[85vh] overflow-y-auto animate-fade-in"
      >
        <div className="w-10 h-1 rounded-full bg-slate-300 mx-auto mb-4" aria-hidden="true" />
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function ConfirmationDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirmer',
  cancelLabel = 'Annuler',
  destructive = false,
  loading = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <Modal open={open} onClose={onCancel} title={title} size="sm">
      <p className="text-sm text-slate-600 leading-relaxed mb-6">{message}</p>
      <div className="flex items-center justify-end gap-3">
        <Button variant="secondary" onClick={onCancel} disabled={loading}>
          {cancelLabel}
        </Button>
        <Button variant={destructive ? 'destructive' : 'primary'} onClick={onConfirm} loading={loading}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}

// ============================================================================
// EmptyState & ErrorState
// ============================================================================
export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-[16px] border border-dashed border-slate-300 bg-[#F8FAFC] p-8 text-center flex flex-col items-center gap-3">
      {icon && (
        <div className="w-12 h-12 rounded-[12px] bg-white border border-slate-200 text-slate-500 flex items-center justify-center">
          {icon}
        </div>
      )}
      <h3 className="text-base font-semibold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-600 max-w-md">{description}</p>
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}

export function ErrorState({
  title = 'Une erreur est survenue',
  description = 'Veuillez réessayer dans un instant.',
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <Alert tone="danger" title={title}>
      <p className="mb-3">{description}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          Réessayer
        </Button>
      )}
    </Alert>
  );
}

// ============================================================================
// Stepper (parcours progressif)
// ============================================================================
export function Stepper({
  steps,
  currentStep,
}: {
  steps: { label: string }[];
  currentStep: number; // 1-based
}) {
  return (
    <ol className="flex items-center gap-2 w-full" aria-label="Progression">
      {steps.map((step, idx) => {
        const stepNum = idx + 1;
        const done = stepNum < currentStep;
        const active = stepNum === currentStep;
        return (
          <li key={step.label} className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span
                className={`w-7 h-7 rounded-full text-xs font-semibold flex items-center justify-center shrink-0 transition-colors ${
                  done
                    ? 'bg-[var(--primary)] text-white'
                    : active
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                {done ? '✓' : stepNum}
              </span>
              <span
                className={`hidden sm:block text-xs font-medium whitespace-nowrap ${
                  active ? 'text-slate-900' : done ? 'text-[#047857]' : 'text-slate-500'
                }`}
              >
                {step.label}
              </span>
            </div>
            <div className="h-1 rounded-full bg-slate-200 mt-2 overflow-hidden">
              <div
                className={`h-full transition-all duration-[250ms] ${
                  done || active ? 'bg-[var(--primary)]' : 'bg-transparent'
                }`}
                style={{ width: done ? '100%' : active ? '60%' : '0%' }}
              />
            </div>
          </li>
        );
      })}
    </ol>
  );
}

// ============================================================================
// QRCodeDisplay (dir="ltr" forcé + fond blanc contrasté)
// ============================================================================
export function QRCodeDisplay({
  value,
  size = 180,
  label,
}: {
  value: string;
  size?: number;
  label?: string;
}) {
  return (
    <div
      dir="ltr"
      className="inline-flex flex-col items-center gap-2 p-4 rounded-[16px] bg-white border border-slate-200 shadow-sm"
    >
      <QRCodeSVG value={value} size={size} level="M" fgColor="#0F172A" bgColor="#FFFFFF" />
      {label && <span className="text-xs font-medium text-slate-600 text-center max-w-[200px] truncate">{label}</span>}
    </div>
  );
}

// ============================================================================
// FileUploader (léger, accessible)
// ============================================================================
export function FileUploader({
  id,
  label,
  accept = 'image/png,image/jpeg,image/webp',
  onFileSelect,
  helper,
}: {
  id: string;
  label: string;
  accept?: string;
  onFileSelect: (file: File) => void;
  helper?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="flex flex-col items-center justify-center gap-2 p-5 rounded-[12px] border border-dashed border-[#64748B] bg-[#F8FAFC] hover:bg-slate-100 cursor-pointer transition-colors text-center"
      >
        <Upload className="w-5 h-5 text-[#047857]" aria-hidden="true" />
        <span className="text-sm font-medium text-slate-900">{label}</span>
        {helper && <span className="text-xs text-slate-500">{helper}</span>}
        <input
          id={id}
          type="file"
          accept={accept}
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onFileSelect(file);
          }}
        />
      </label>
    </div>
  );
}

// ============================================================================
// Toast & ActivityTimeline & Pagination
// ============================================================================
export function Toast({
  message,
  tone = 'success',
  onDismiss,
}: {
  message: string;
  tone?: 'success' | 'danger' | 'info';
  onDismiss?: () => void;
}) {
  const styles = {
    success: 'bg-slate-900 text-white border-emerald-500/40',
    danger: 'bg-[#B91C1C] text-white border-red-400/40',
    info: 'bg-slate-800 text-white border-slate-600',
  };
  return (
    <div
      role="status"
      className={`fixed bottom-20 sm:bottom-6 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 z-50 flex items-center gap-3 px-4 py-3 rounded-[12px] border shadow-lg text-sm font-medium max-w-[92vw] ${styles[tone]}`}
    >
      <span>{message}</span>
      {onDismiss && (
        <button type="button" onClick={onDismiss} aria-label="Fermer la notification" className="opacity-80 hover:opacity-100">
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export function ActivityTimeline({
  items,
}: {
  items: { id: string; title: string; subtitle?: string; time: string; tone?: 'success' | 'neutral' | 'warning' }[];
}) {
  return (
    <ul className="space-y-4">
      {items.map((item) => {
        const dot =
          item.tone === 'success'
            ? 'bg-[#047857]'
            : item.tone === 'warning'
            ? 'bg-amber-600'
            : 'bg-slate-400';
        return (
          <li key={item.id} className="flex items-start gap-3">
            <span className={`w-2.5 h-2.5 rounded-full mt-2 shrink-0 ${dot}`} aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-900">{item.title}</p>
              {item.subtitle && <p className="text-xs text-slate-600">{item.subtitle}</p>}
            </div>
            <span className="text-xs text-slate-500 whitespace-nowrap tabular-nums">{item.time}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
}) {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-between gap-2 pt-3">
      <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        Précédent
      </Button>
      <span className="text-xs font-medium text-slate-600 tabular-nums">
        Page {page} / {totalPages}
      </span>
      <Button variant="secondary" size="sm" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
        Suivant
      </Button>
    </div>
  );
}
