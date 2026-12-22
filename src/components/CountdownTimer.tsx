import {useEffect, useState} from 'react';
import {Flower2} from 'lucide-react';

interface CountdownTimerProps {
  flowersEnabled: boolean;
  onToggleFlowers: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

const TARGET_TIMESTAMP = new Date('2027-01-02T14:00:00').getTime();

function computeTimeRemaining(): TimeRemaining {
  const diff = TARGET_TIMESTAMP - Date.now();
  if (diff <= 0) {
    return {days: 0, hours: 0, minutes: 0, seconds: 0, reached: true};
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {days, hours, minutes, seconds, reached: false};
}

export function CountdownTimer({
  flowersEnabled,
  onToggleFlowers,
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(computeTimeRemaining);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(computeTimeRemaining());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="top"
      aria-label="Wedding countdown timer"
      className="bg-[#F5D7BE] border-b border-[#DFB899] text-[#241118]"
    >
      <div className="max-w-[1260px] mx-auto px-6 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Left Event Meta */}
        <div className="text-center lg:text-left">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#96142D]">
            Countdown to Our Union
          </p>
          <p className="font-serif text-xl sm:text-2xl font-semibold text-[#241118]">
            2nd January, 2027 · 2:00 PM ·{' '}
            <span className="font-sans text-xs font-medium text-[#5D3642]">
              Fadan Fobur, Jan Kasa
            </span>
          </p>
        </div>

        {/* Center Unified Divided Ribbon Counter */}
        {timeLeft.reached ? (
          <p className="text-center font-serif text-2xl font-semibold text-[#96142D]">
            Alhamdulillah · Our Union Day Has Arrived
          </p>
        ) : (
          <div className="grid grid-cols-4 divide-x divide-[#DFB899] bg-[#FFF3E8] border border-[#DFB899] rounded-2xl overflow-hidden shadow-xs">
            <div className="px-3.5 sm:px-6 py-2.5 text-center">
              <p className="font-serif text-2xl sm:text-4xl font-bold text-[#2E101E] tabular-nums leading-none">
                {String(timeLeft.days).padStart(2, '0')}
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-[#5D3642]">
                {timeLeft.days === 1 ? 'Day' : 'Days'}
              </p>
            </div>

            <div className="px-3.5 sm:px-6 py-2.5 text-center">
              <p className="font-serif text-2xl sm:text-4xl font-bold text-[#B81D3A] tabular-nums leading-none">
                {String(timeLeft.hours).padStart(2, '0')}
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-[#5D3642]">
                {timeLeft.hours === 1 ? 'Hour' : 'Hours'}
              </p>
            </div>

            <div className="px-3.5 sm:px-6 py-2.5 text-center">
              <p className="font-serif text-2xl sm:text-4xl font-bold text-[#8A5A06] tabular-nums leading-none">
                {String(timeLeft.minutes).padStart(2, '0')}
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-[#5D3642]">
                {timeLeft.minutes === 1 ? 'Minute' : 'Minutes'}
              </p>
            </div>

            <div className="px-3.5 sm:px-6 py-2.5 text-center">
              <p className="font-serif text-2xl sm:text-4xl font-bold text-[#96142D] tabular-nums leading-none">
                {String(timeLeft.seconds).padStart(2, '0')}
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-[#5D3642]">
                {timeLeft.seconds === 1 ? 'Second' : 'Seconds'}
              </p>
            </div>
          </div>
        )}

        {/* Right Petals Action */}
        <button
          type="button"
          onClick={onToggleFlowers}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#241118] hover:text-[#B81D3A] px-4 py-2.5 rounded-xl border border-[#DFB899] bg-[#FFF3E8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Flower2 className="w-3.5 h-3.5 text-[#B81D3A]" />
          <span>
            {flowersEnabled ? 'Pause Love Petals' : 'Resume Love Petals'}
          </span>
        </button>
      </div>
    </section>
  );
}
