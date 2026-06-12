'use client'

import { useEffect, useState } from 'react'

export function ThemeToggle() {
  // null = not yet mounted (avoids hydration mismatch)
  const [theme, setTheme] = useState<'dark' | 'light' | null>(null)

  useEffect(() => {
    // Read from the data-theme already set by the blocking script in layout.tsx
    const current = document.documentElement.getAttribute('data-theme')
    setTheme(current === 'dark' ? 'dark' : 'light')
  }, [])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    try { localStorage.setItem('forgedby-theme', next) } catch(e) {}
  }

  // Render a same-size placeholder before mount so layout doesn't shift
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggle}
      role="switch"
      aria-checked={isDark}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        width: '56px',
        height: '30px',
        borderRadius: '9999px',
        padding: '3px',
        cursor: 'pointer',
        flexShrink: 0,
        border: '1px solid color-mix(in oklch, currentColor 15%, transparent)',
        background: theme === null
          ? 'var(--color-surface-offset)'
          : isDark
            ? 'color-mix(in oklch, var(--color-primary) 20%, var(--color-surface))'
            : 'color-mix(in oklch, #f59e0b 20%, var(--color-surface))',
        transition: 'background 300ms ease, border-color 300ms ease',
        opacity: theme === null ? 0 : 1,
      }}
    >
      {/* Moon icon — left side */}
      <span style={{
        position: 'absolute',
        left: '6px',
        display: 'flex',
        alignItems: 'center',
        opacity: isDark ? 1 : 0.35,
        transition: 'opacity 300ms ease',
        pointerEvents: 'none',
      }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </span>

      {/* Sun icon — right side */}
      <span style={{
        position: 'absolute',
        right: '6px',
        display: 'flex',
        alignItems: 'center',
        opacity: isDark ? 0.35 : 1,
        transition: 'opacity 300ms ease',
        pointerEvents: 'none',
      }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="5" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
        </svg>
      </span>

      {/* Sliding thumb */}
      <span style={{
        position: 'absolute',
        top: '3px',
        left: isDark ? '3px' : 'calc(100% - 27px)',
        width: '24px',
        height: '24px',
        borderRadius: '9999px',
        background: 'var(--color-surface-2)',
        boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
        transition: 'left 300ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        pointerEvents: 'none',
      }} />
    </button>
  )
}
