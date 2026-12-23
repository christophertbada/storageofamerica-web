'use client';
import { useEffect, useState } from 'react';

// Preview-only control for comparing the two looks. Hidden once the site is live.
export default function ThemeSwitch() {
  const [t, setT] = useState('a');
  useEffect(() => setT(document.documentElement.dataset.theme || 'a'), []);
  const pick = (v: string) => {
    document.documentElement.dataset.theme = v;
    try { localStorage.setItem('soa-theme', v); } catch {}
    setT(v);
  };
  return (
    <div className="theme-switch" role="group" aria-label="Preview look">
      <span>Look</span>
      <button aria-pressed={t === 'a'} onClick={() => pick('a')}>A</button>
      <button aria-pressed={t === 'b'} onClick={() => pick('b')}>B</button>
    </div>
  );
}
