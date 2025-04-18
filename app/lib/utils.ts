import type {ClassValue} from 'class-variance-authority/types';
import {cx} from 'class-variance-authority';
import {twMerge} from 'tailwind-merge';
import { I18nLocale } from '~/lib/i18n';
export function cn(...inputs: ClassValue[]) {
  return twMerge(cx(inputs));
}

export function parseAsCurrency(value: number, locale: I18nLocale) {
  return new Intl.NumberFormat(locale.language + '-' + locale.country, {
    currency: locale?.currency,
    style: 'currency',
  }).format(value);
}
