import {useRef, useState} from 'react';
import {MotionConfig} from 'framer-motion';
import {Gift, MessageCircle} from 'lucide-react';
import {FallingFlowers} from './components/FallingFlowers';
import {Navbar} from './components/Navbar';
import {
  RomanticAudioHandle,
  RomanticAudioPlayer,
} from './components/RomanticAudioPlayer';
import {CountdownTimer} from './components/CountdownTimer';
import {ProposalSection} from './components/ProposalSection';
import {HeroSection} from './components/HeroSection';
import {LoveLetterSection} from './components/LoveLetterSection';
import {LoveStoryBox} from './components/LoveStoryBox';
import {GallerySection} from './components/GallerySection';
import {WeddingVenueSection} from './components/WeddingVenueSection';
import {DuaPrayersSection} from './components/DuaPrayersSection';
import {DonationModal} from './components/DonationModal';
import {MarriageMeaningSection} from './components/MarriageMeaningSection';
import {MorningMessagesSection} from './components/MorningMessagesSection';
import {GuestbookSection} from './components/GuestbookSection';

export default function App() {
  const [flowersEnabled, setFlowersEnabled] = useState(true);
  const [burstKey, setBurstKey] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [customTrackName, setCustomTrackName] = useState<string | null>(null);
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const audioPlayerRef = useRef<RomanticAudioHandle | null>(null);

  const handleCelebrateBurst = () => {
    setFlowersEnabled(true);
    setBurstKey((prev) => prev + 1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FBE6D4] text-[#241118] relative">
      {/* Hidden continuous background audio player */}
      <RomanticAudioPlayer
        ref={audioPlayerRef}
        onPlayingChange={setIsMusicPlaying}
        onTrackLabelChange={setCustomTrackName}
      />

      {/* Continuously dropping Red, Black, White & Gold love flowers on visit */}
      <FallingFlowers enabled={flowersEnabled} burstKey={burstKey} />

      <Navbar
        isMusicPlaying={isMusicPlaying}
        customTrackName={customTrackName}
        onToggleMusic={() => audioPlayerRef.current?.toggle()}
        onSelectMusicFile={(file) => {
          void audioPlayerRef.current?.setCustomFile(file);
        }}
        onOpenDonation={() => setIsDonationOpen(true)}
      />

      <main>
        <CountdownTimer
          flowersEnabled={flowersEnabled}
          onToggleFlowers={() => setFlowersEnabled((prev) => !prev)}
        />
        <ProposalSection onCelebrateBurst={handleCelebrateBurst} />
        <HeroSection />
        <MarriageMeaningSection />
        <LoveLetterSection />
        <LoveStoryBox />
        <MorningMessagesSection />
        <GallerySection />
        <WeddingVenueSection onOpenDonation={() => setIsDonationOpen(true)} />
        <DuaPrayersSection />
        <GuestbookSection />
      </main>

      <footer className="bg-[#2E101E] text-[#FCEAD9] border-t border-[#4D1E34] px-6 py-10">
        <div className="max-w-[1200px] mx-auto space-y-6 text-xs">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-serif text-xl font-bold text-white">
              Safiyanu Abubakar &amp; Salima Saleh Arin
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <p className="text-[#EED9DF]">
                2nd January, 2027 · 2:00 PM · Fadan Fobur, Jan Kasa · Outfit:
                Pure White
              </p>
              <button
                type="button"
                onClick={() => setIsDonationOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#2E101E] bg-[#F7DDA0] border border-[#D4A742] rounded-lg hover:bg-[#FFE8B4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Gift className="w-3.5 h-3.5 text-[#96142D]" />
                <span>Donate · ECOBANK</span>
              </button>
            </div>
          </div>

          <div className="pt-5 border-t border-[#4D1E34] flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <p className="text-[#EED9DF]">
              Interested in something like this for your wedding events? Message
              on WhatsApp:
            </p>
            <a
              href="https://wa.me/2347068180099"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#461A2F] border border-[#6B2B49] text-[#F3C86A] font-semibold hover:bg-[#5B233E] hover:text-white transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <MessageCircle className="w-4 h-4" />
              <span>+2347068180099</span>
            </a>
          </div>
        </div>
      </footer>

        <DonationModal
          isOpen={isDonationOpen}
          onClose={() => setIsDonationOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
