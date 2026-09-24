interface HeaderProps {
  title?: string
  subtitle?: string
  onMenuClick?: () => void
}

function Header({
  title = 'Security Control Center',
  subtitle = 'Autonomous financial agent monitoring',
  onMenuClick,
}: HeaderProps) {
  return (
    <header className="h-16 border-b border-slate-800 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">

      {/* Left: Menu button (mobile) + Title */}

      <div className="flex items-center gap-3 min-w-0">

        <button
          onClick={onMenuClick}
          aria-label="Open menu"
          className="md:hidden shrink-0 w-9 h-9 flex items-center justify-center rounded-lg border border-slate-800 text-slate-300 hover:bg-slate-900"
        >
          ☰
        </button>

        <div className="min-w-0">
          <h2 className="text-sm font-medium text-slate-100 truncate">
            {title}
          </h2>

          <p className="text-xs text-slate-500 truncate hidden sm:block">
            {subtitle}
          </p>
        </div>

      </div>

      {/* Right: System Status */}

      <div className="flex items-center gap-2 sm:gap-4 shrink-0">

        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 border border-slate-800 rounded-full">

          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>

          <span className="text-xs text-slate-400">
            All systems operational
          </span>

        </div>

        {/* User */}

        <div className="w-8 h-8 shrink-0 rounded-full bg-slate-800 flex items-center justify-center text-xs font-medium text-slate-200">
          IG
        </div>

      </div>

    </header>
  )
}

export default Header