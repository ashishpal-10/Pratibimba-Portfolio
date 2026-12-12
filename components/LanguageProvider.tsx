'use client';
import { ReactNode } from 'react';
import { dictionaries } from '@/locales';

export const useLang = () => ({ lang: 'en' as const, t: dictionaries.en });

export default function LanguageProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
