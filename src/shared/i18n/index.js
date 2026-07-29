import { es } from './es';

const locales = { es };

export const t = (path, locale = 'es') =>
  path.split('.').reduce((acc, key) => acc?.[key], locales[locale]) || path;
