import en from './en';
export const dictionaries = { en } as const;
export type Lang = keyof typeof dictionaries;
