import { motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

/**
 * Attractive tactile Daylight / Night mode switch button.
 * Smooth sliding orb with warm sunlit gold aura in Daylight mode
 * and deep celestial teal/silver crescent glow in Night mode.
 */
export default function ThemeToggleButton({ compact = false }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.95 }}
      aria-label={isDark ? 'Switch to Daylight mode' : 'Switch to Evening dark mode'}
      aria-pressed={!isDark}
      title={isDark ? 'Daylight Mode' : 'Evening Mode'}
      className={`group relative inline-flex h-10 items-center rounded-full p-1 transition-all duration-300 border whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] ${
        isDark
          ? 'bg-gradient-to-r from-[#131C1E] via-[#1B2B2C] to-[#233D3D] border-[rgba(213,178,110,0.45)] marjani-theme-glow-night'
          : 'bg-gradient-to-r from-[#FBF4E4] via-[#F5E6C4] to-[#EED7A1] border-[rgba(198,161,91,0.55)] marjani-theme-glow-day'
      } ${compact ? 'w-[68px]' : 'gap-2 pr-3'}`}
    >
      {/* Subtle decorative twinkling pinpoints inside night sky / warm glint in day */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-2.5 top-2 h-1 w-1 rounded-full transition-opacity duration-300 ${
          isDark ? 'bg-[#E4C78D]/70 opacity-100' : 'bg-white/80 opacity-0'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-3 bottom-2 h-0.5 w-0.5 rounded-full transition-opacity duration-300 ${
          isDark ? 'bg-white/60 opacity-100' : 'opacity-0'
        }`}
      />

      {/* Sliding Tactile 3D Orb */}
      <div className="relative flex h-8 w-[58px] items-center">
        <motion.span
          layout
          transition={{
            type: 'spring',
            stiffness: 420,
            damping: 28,
          }}
          className={`flex h-7 w-7 items-center justify-center rounded-full shadow-md ${
            isDark
              ? 'ml-[29px] bg-gradient-to-br from-[#F5E6C4] via-[#D5B26E] to-[#967534] text-[#141A1B]'
              : 'ml-[2px] bg-gradient-to-br from-[#FFF9EB] via-[#F6D365] to-[#D49B35] text-[#4E3409]'
          }`}
        >
          <motion.span
            key={isDark ? 'moon' : 'sun'}
            initial={{ rotate: -45, scale: 0.6, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center"
          >
            {isDark ? (
              <Moon className="h-3.5 w-3.5 fill-current" strokeWidth={1.75} />
            ) : (
              <Sun className="h-4 w-4" strokeWidth={2.2} />
            )}
          </motion.span>
        </motion.span>

        {/* Opposite faint icon hint inside track */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute transition-opacity duration-300 ${
            isDark
              ? 'left-2 text-[#E4C78D]/55 opacity-100'
              : 'right-2 text-[#967534]/55 opacity-100'
          }`}
        >
          {isDark ? (
            <Sun className="h-3.5 w-3.5" strokeWidth={1.75} />
          ) : (
            <Moon className="h-3.5 w-3.5" strokeWidth={1.75} />
          )}
        </span>
      </div>

      {!compact && (
        <span
          className={`hidden xl:inline text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
            isDark ? 'text-[#F5F1E8]' : 'text-[#3D2E10]'
          }`}
        >
          {isDark ? 'Daylight' : 'Evening'}
        </span>
      )}
    </motion.button>
  );
}
