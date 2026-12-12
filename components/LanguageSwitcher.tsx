'use client';
import { useLang } from './LanguageProvider';
export default function LanguageSwitcher() {
  const { lang, setLang } = useLang();
  const btn = (l: 'en', text: string) => (
    <button type="button" lang={l} aria-pressed={lang === l} onClick={() => setLang(l)}
      className={`min-h-[22px] font-sans text-[15px] transition-colors ${lang === l ? 'text-white' : 'text-white/50 hover:text-white'}`}>{text}</button>
  );
  return <div role="group" aria-label="Language" className="flex flex-col items-center leading-tight">{btn('en', 'En')}</div>;
}
