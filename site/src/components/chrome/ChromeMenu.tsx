import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import type { ReactNode } from 'react';

const CONTENT_PROPS = {
  className: 'chrome-menu',
  align: 'end' as const,
  sideOffset: 6,
  collisionPadding: 8,
};

export function ChromeMenuTrigger({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  return (
    <DropdownMenu.Trigger className="chrome-btn chrome-btn--circle" aria-label={label}>
      {children}
    </DropdownMenu.Trigger>
  );
}

export function ChromeMenuContent({ children }: { children: ReactNode }) {
  return (
    <DropdownMenu.Portal>
      <DropdownMenu.Content {...CONTENT_PROPS}>{children}</DropdownMenu.Content>
    </DropdownMenu.Portal>
  );
}

export function ChromeMenuItem({
  children,
  onSelect,
  current,
}: {
  children: ReactNode;
  onSelect?: () => void;
  current?: boolean;
}) {
  return (
    <DropdownMenu.Item
      className="chrome-menu__item"
      aria-current={current ? 'true' : undefined}
      onSelect={onSelect}
    >
      {children}
    </DropdownMenu.Item>
  );
}

export function ChromeMenuRadioItem({
  children,
  value,
}: {
  children: ReactNode;
  value: string;
}) {
  return (
    <DropdownMenu.RadioItem className="chrome-menu__item chrome-menu__item--radio" value={value}>
      {children}
    </DropdownMenu.RadioItem>
  );
}

export const ChromeDropdown = DropdownMenu.Root;
export const ChromeMenuRadioGroup = DropdownMenu.RadioGroup;