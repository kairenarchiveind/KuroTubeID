import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ltf } from '../i18n';
import type { Language } from '../types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatViews(views: number, lang: Language = 'en'): string {
  if (views >= 1_000_000) {
    const val = (views / 1_000_000).toFixed(1).replace('.0', '');
    return ltf("mViews", "{val} jt tayangan", { val }, lang);
  }
  if (views >= 1_000) {
    const val = (views / 1_000).toFixed(1).replace('.0', '');
    return ltf("kViews", "{val} rb tayangan", { val }, lang);
  }
  return ltf("views_3", "{views} tayangan", { views }, lang);
}

export function formatSubscribers(count: number, lang: Language = 'en'): string {
  if (count >= 1_000_000) {
    const val = (count / 1_000_000).toFixed(1).replace('.0', '');
    return ltf("mSubscribers", "{val} jt subscriber", { val }, lang);
  }
  if (count >= 1_000) {
    const val = (count / 1_000).toFixed(1).replace('.0', '');
    return ltf("kSubscribers", "{val} rb subscriber", { val }, lang);
  }
  return ltf("subscribers", "{count} subscriber", { count }, lang);
}
