import { useEffect, useState } from 'react';
import {
  ChromeDropdown,
  ChromeMenuContent,
  ChromeMenuRadioGroup,
  ChromeMenuRadioItem,
  ChromeMenuTrigger,
} from '@/components/chrome/ChromeMenu';
import { useSite } from '@/context/SiteContext';

type ThemeMode = 'light' | 'dark' | 'system';

function applyTheme(mode: ThemeMode) {
  try {
    localStorage.setItem('obs-theme', mode);
  } catch {
    /* noop */
  }
  const dark = mode === 'dark' || (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
}

function readTheme(): ThemeMode {
  if (typeof localStorage === 'undefined') return 'system';
  const v = localStorage.getItem('obs-theme');
  return v === 'light' || v === 'dark' || v === 'system' ? v : 'system';
}

function IconSun() {
  return (
    <svg className="chrome-btn__glyph" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <circle cx="12" cy="12" r="5" fill="currentColor" />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        d="M12 2v2M12 20v2M4 12H2M22 12h-2M5.6 5.6L4.2 4.2M19.8 19.8l-1.4-1.4M18.4 5.6l1.4-1.4M5.6 18.4l-1.4 1.4"
      />
    </svg>
  );
}

function IconMoon() {
  return (
    <svg className="chrome-btn__glyph" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path fill="currentColor" d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5z" />
    </svg>
  );
}

function IconSystem() {
  return (
    <svg className="chrome-btn__glyph" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path fill="currentColor" d="M4 5h16v10H4V5zm2 12h12v2H6v-2z" />
    </svg>
  );
}

const TRIGGER_ICON: Record<ThemeMode, () => JSX.Element> = {
  light: IconSun,
  dark: IconMoon,
  system: IconSystem,
};

export function ThemeMenu() {
  const { ui } = useSite();
  const [mode, setMode] = useState<ThemeMode>(() => readTheme());

  useEffect(() => {
    applyTheme(mode);
  }, [mode]);

  const TriggerIcon = TRIGGER_ICON[mode];

  return (
    <ChromeDropdown>
      <ChromeMenuTrigger label={ui.themeLabel}>
        <TriggerIcon />
      </ChromeMenuTrigger>
      <ChromeMenuContent>
        <ChromeMenuRadioGroup
          value={mode}
          onValueChange={(v) => {
            const next = v as ThemeMode;
            setMode(next);
            applyTheme(next);
          }}
        >
          <ChromeMenuRadioItem value="light">
            <IconSun /> {ui.themeLight}
          </ChromeMenuRadioItem>
          <ChromeMenuRadioItem value="dark">
            <IconMoon /> {ui.themeDark}
          </ChromeMenuRadioItem>
          <ChromeMenuRadioItem value="system">
            <IconSystem /> {ui.themeSystem}
          </ChromeMenuRadioItem>
        </ChromeMenuRadioGroup>
      </ChromeMenuContent>
    </ChromeDropdown>
  );
}