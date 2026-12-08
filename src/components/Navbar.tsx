import { Bell, Search, X } from 'lucide-react';

interface NavbarProps {
  query: string;
  onQueryChange: (q: string) => void;
}

export function Navbar({ query, onQueryChange }: NavbarProps) {
  const navLinks = ['Home', 'Series', 'Movies', 'New & Popular', 'My List'];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-black via-black/70 to-transparent">
      <div className="flex items-center gap-4 md:gap-8 px-4 md:px-12 h-16">
        <a href="#" className="flex items-center shrink-0" aria-label="Home">
          <span className="text-red-600 font-black text-2xl md:text-3xl tracking-tighter font-sans uppercase">
            Film<span className="text-white">flix</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-6 text-sm text-gray-200">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              onClick={(e) => e.preventDefault()}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 md:gap-6 ml-auto">
          <div className="flex items-center border border-white/40 bg-black/70 rounded-sm">
            <div className="pl-2 py-1.5 text-gray-300">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Titles, genres"
              className="bg-transparent text-sm text-white placeholder-gray-400 px-2 py-1 w-28 md:w-52 focus:outline-none"
            />
            {query && (
              <button
                onClick={() => onQueryChange('')}
                className="pr-2 text-gray-400 hover:text-white"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            className="text-gray-200 hover:text-white transition-colors hidden sm:block relative"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-red-600 text-[10px] font-bold text-white rounded-full w-4 h-4 flex items-center justify-center">
              3
            </span>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-red-600 to-red-900 flex items-center justify-center text-white text-sm font-semibold">
              A
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
