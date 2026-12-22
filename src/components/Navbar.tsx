import {useRef} from 'react';
import {Gift, Music, Pause, Play} from 'lucide-react';
import heartFlowersCrest from '../assets/images/heart_flowers_crest_1797636120984.jpg';

interface NavbarProps {
  isMusicPlaying: boolean;
  customTrackName: string | null;
  onToggleMusic: () => void;
  onSelectMusicFile: (file: File) => void;
  onOpenDonation: () => void;
}

const NAV_LINKS = [
  {href: '#proposal', label: 'Proposal'},
  {href: '#marriage', label: 'Marriage'},
  {href: '#letter', label: 'Love Letter'},
  {href: '#story', label: 'Our Story'},
  {href: '#mornings', label: 'Mornings'},
  {href: '#gallery', label: 'Portraits'},
  {href: '#venue', label: 'Venue'},
  {href: '#duas', label: 'Duas'},
  {href: '#guestbook', label: 'Guestbook'},
];

export function Navbar({
  isMusicPlaying,
  customTrackName,
  onToggleMusic,
  onSelectMusicFile,
  onOpenDonation,
}: NavbarProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <header className="sticky top-0 z-30 bg-[#FFF3E8]/92 backdrop-blur-md text-[#241118] border-b border-[#DFB899] shadow-[0_8px_28px_-14px_rgba(46,16,30,0.22)]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4 lg:gap-6">
        {/* Brand Masthead with Floral Heart Crest */}
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#241118] whitespace-nowrap shrink-0"
        >
            <span>Safiyanu</span>
            <span className="relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-[#DFB899] bg-[#FFF3E8] shrink-0">
              <img
                src={heartFlowersCrest}
                alt="Floral heart wreath with ruby roses and golden leaves"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center scale-[1.28]"
              />
              <span
                aria-hidden="true"
                className="relative z-10 italic text-[13px] sm:text-sm font-bold text-[#B81D3A] leading-none"
              >
                &amp;
              </span>
            </span>
          <span>Salima</span>
        </a>

        {/* Editorial Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] font-medium text-[#5D3642]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#B81D3A] transition-colors whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#B81D3A] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls with Floral Kitten Medallion */}
        <div className="flex items-center gap-2 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                onSelectMusicFile(file);
              }
              e.target.value = '';
            }}
          />

          <button
            type="button"
            data-music-toggle="true"
            onClick={onToggleMusic}
            aria-pressed={isMusicPlaying}
            aria-label={
              isMusicPlaying ? 'Pause background music' : 'Play background music'
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#241118] bg-[#FBE6D4] border border-[#DFB899] rounded-xl hover:bg-[#F5D7BE] hover:border-[#B81D3A]/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isMusicPlaying ? (
              <Pause className="w-3.5 h-3.5 text-[#B81D3A]" />
            ) : (
              <Play className="w-3.5 h-3.5 text-[#B81D3A]" />
            )}
            <span className="hidden sm:inline">
              {isMusicPlaying ? 'Pause' : 'Music'}
            </span>
          </button>

          <button
            type="button"
            data-music-toggle="true"
            title={
              customTrackName
                ? `Playing: ${customTrackName} (click to change song)`
                : 'Load your own song file (e.g. Perfect by Ed Sheeran MP3)'
            }
            aria-label="Choose custom background song file"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#5D3642] bg-[#FBE6D4] border border-[#DFB899] rounded-xl hover:bg-[#F5D7BE] hover:text-[#241118] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Music className="w-3.5 h-3.5 text-[#8A5A06]" />
            <span className="hidden xl:inline">
              {customTrackName ? 'Change Song' : 'Add Song MP3'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenDonation}
            aria-label="Send wedding gift or donation via ECOBANK"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F7DDA0] bg-[#2E101E] border border-[#8A5A06]/60 rounded-xl hover:bg-[#461A2F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Gift className="w-3.5 h-3.5 text-[#F3C86A]" />
            <span>Donate</span>
          </button>
        </div>
      </div>
    </header>
  );
}
