import { useLocation, useNavigate } from 'react-router-dom';
import {
  ChromeDropdown,
  ChromeMenuContent,
  ChromeMenuItem,
  ChromeMenuTrigger,
} from '@/components/chrome/ChromeMenu';
import { equivalentPath } from '@/lib/routes';
import { persistLocale, type Locale, LOCALES } from '@/lib/locale';
import { useSite } from '@/context/SiteContext';

const NAMES: Record<Locale, string> = { en: 'English', fr: 'Français', pt: 'Português' };
const SHORT: Record<Locale, string> = { en: 'EN', fr: 'FR', pt: 'PT' };

export function LangMenu() {
  const { locale, ui } = useSite();
  const loc = useLocation();
  const nav = useNavigate();

  const switchLocale = (l: Locale) => {
    persistLocale(l);
    const path = equivalentPath(loc.pathname || `/${locale}/`, l);
    const hash = loc.hash || '';
    nav(`${path}${hash}`);
  };

  return (
    <ChromeDropdown>
      <ChromeMenuTrigger label={`${ui.langnav}, ${SHORT[locale]}`}>
        <span className="chrome-btn__glyph" aria-hidden="true">
          {SHORT[locale]}
        </span>
      </ChromeMenuTrigger>
      <ChromeMenuContent>
        {LOCALES.map((l) => (
          <ChromeMenuItem key={l} current={l === locale} onSelect={() => switchLocale(l)}>
            {NAMES[l]} ({SHORT[l]})
          </ChromeMenuItem>
        ))}
      </ChromeMenuContent>
    </ChromeDropdown>
  );
}