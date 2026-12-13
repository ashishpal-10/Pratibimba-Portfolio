'use client';
import { ReactNode } from 'react';
import { dictionaries } from '@/data/dictionaries';

export const useLang = () => ({ t: dictionaries.en });

export default function LanguageProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
