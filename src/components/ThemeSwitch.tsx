import { useTheme } from '../lib/useTheme'

/*
 * Light/dark switch. A sun sits at the left end of the track and a moon at the
 * right; the knob covers whichever mode is not active.
 */
const ThemeSwitch = ({ className = '' }: { className?: string }) => {
  const { isLight, toggle } = useTheme()
  return (
    <button
      type="button"
      role="switch"
      aria-checked={!isLight}
      aria-label="Dark mode"
      onClick={toggle}
      className={`tab-focus-outline relative h-11 w-[66px] shrink-0 cursor-pointer rounded-full ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1.5 h-8 w-16 rounded-full border transition-colors ${
          isLight ? 'border-ink-3 bg-[#eef1f6]' : 'border-ink-3 bg-[#3a3a3a]'
        }`}
      >
        <svg viewBox="0 0 24 24" className="absolute left-[7px] top-[6px] size-[18px]">
          <circle cx="12" cy="12" r="5" fill="#F5B301" />
          <path
            d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"
            stroke="#F5B301"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
        <svg viewBox="0 0 24 24" className="absolute right-2 top-[7px] size-4">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" fill="#AFC0F5" />
        </svg>
        <span
          className={`absolute top-[3px] size-6 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.3)] transition-[left] duration-200 motion-reduce:transition-none ${
            isLight ? 'left-[35px]' : 'left-[3px]'
          }`}
        />
      </span>
    </button>
  )
}

export default ThemeSwitch
