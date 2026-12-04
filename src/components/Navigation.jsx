function Navbar({ activeTab, onSelectTab, theme, onToggleTheme, profile }) {
  const navItems = [
    { id: 'home', label: 'Beranda' },
    { id: 'schedule', label: 'Jadwal' },
    { id: 'structure', label: 'Struktur' },
    { id: 'gallery', label: 'Galeri' },
    { id: 'community', label: 'Interaksi' },
    { id: 'mbg', label: 'MBG' },
    { id: 'piket', label: 'Piket' },
    { id: 'showcase', label: 'Foto' },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-black/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-end px-4 py-3 pl-44 sm:justify-between sm:pl-48">
        <span className="hidden max-w-[40%] truncate text-sm font-bold tracking-wide rainbow-text sm:inline">
          {String((profile && profile.name) || 'KELAS V3').toUpperCase()}
        </span>
        <nav className="flex items-center gap-1 overflow-x-auto sm:gap-1.5" aria-label="Navigasi utama">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition whitespace-nowrap ${
                  active
                    ? 'bg-white text-black shadow'
                    : 'text-neutral-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'light' ? 'Ganti ke tema gelap' : 'Ganti ke tema terang'}
          title={theme === 'light' ? 'Ganti ke tema gelap' : 'Ganti ke tema terang'}
          className="ml-1.5 flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-neutral-200 transition hover:bg-white/10 hover:text-white"
        >
          {theme === 'light' ? (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          )}
          <span className="hidden sm:inline">{theme === 'light' ? 'Gelap' : 'Terang'}</span>
        </button>
      </div>
    </header>
  );
}

function BottomNav({ activeTab, onSelectTab }) {
  const items = [
    { id: 'home', label: 'Home' },
    { id: 'schedule', label: 'Jadwal' },
    { id: 'structure', label: 'Struktur' },
    { id: 'gallery', label: 'Galeri' },
    { id: 'community', label: 'Chat' },
    { id: 'mbg', label: 'MBG' },
    { id: 'piket', label: 'Piket' },
    { id: 'showcase', label: 'Foto' },
  ];

  return (
    <nav
      aria-label="Navigasi bawah"
      className="fixed bottom-0 inset-x-0 z-30 border-t border-white/10 bg-neutral-950/95 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-8">
        {items.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`py-2.5 text-[10px] font-medium transition ${
                active ? 'rainbow-text font-bold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
