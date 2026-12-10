import { SITE_URL } from '../data/site';

export const absolute = (path: string) => new URL(path, SITE_URL).href;
export const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);
export const isCurrent = (href: string, pathname: string) => {
  const clean = (p: string) => (p.endsWith('/') ? p : `${p}/`);
  return href === '/' ? clean(pathname) === '/' : clean(pathname).startsWith(clean(href));
};
