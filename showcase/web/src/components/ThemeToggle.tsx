import React, { useRef } from 'react';
import { KayanIcon } from '../../../../packages/web/src';
import {
  runThemeIrisTransition,
  type ThemeMode,
} from '../utils/themeTransition';

interface ThemeToggleProps {
  dark: boolean;
  onChangeMode: (nextMode: ThemeMode) => void;
}

export function ThemeToggle({ dark, onChangeMode }: ThemeToggleProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleToggle = () => {
    const nextMode: ThemeMode = dark ? 'light' : 'dark';
    runThemeIrisTransition(nextMode, buttonRef.current, onChangeMode);
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      className={`tt${dark ? ' flip' : ''}`}
      onClick={handleToggle}
      aria-pressed={dark}
      aria-label={dark ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن'}
      title={dark ? 'الوضع الفاتح' : 'الوضع الداكن'}
    >
      <span className="tt-coin" data-anim="true" aria-hidden="true">
        <span className="tt-f" data-anim="true">
          <KayanIcon name="moon" size={17} strokeWidth={1.9} />
        </span>
        <span className="tt-b" data-anim="true">
          <KayanIcon name="sun" size={17} strokeWidth={1.9} />
        </span>
      </span>
    </button>
  );
}
