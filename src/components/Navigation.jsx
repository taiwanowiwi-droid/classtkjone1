function Navbar({ activeTab, onSelectTab, profile }) {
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
