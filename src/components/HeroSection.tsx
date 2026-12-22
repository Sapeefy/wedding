import {ArrowDown} from 'lucide-react';
import {HERO_PORTRAIT} from '../data/storyContent';
import {ScrollReveal} from './ScrollReveal';

export function HeroSection() {
  return (
    <section className="py-16 md:py-22 px-6 border-t border-[#DFB899] bg-[#F5D7BE]">
      <div className="max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Soft-Arch Floral Portrait Frame */}
          <ScrollReveal delay={0.04} className="lg:col-span-6">
            <div className="p-3.5 bg-[#FFF3E8] border border-[#DFB899] rounded-t-[160px] rounded-b-2xl shadow-sm">
              <div className="relative h-[440px] lg:h-[510px] rounded-t-[148px] rounded-b-xl overflow-hidden bg-[#2E101E]">
                <img
                  src={HERO_PORTRAIT}
                  alt="Safiyanu and Salima standing beneath a white floral arch"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 md:p-8">
                  <p className="font-serif italic text-xl md:text-2xl text-white leading-snug">
                    “Yesterday was our journey, today is our blessing, and
                    tomorrow, Insha Allah, will be our forever.”
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Editorial Broadside */}
          <ScrollReveal delay={0.12} className="lg:col-span-6 space-y-7">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#96142D]">
                Safiyanu Abubakar (Sapeefy) &amp; Salima Saleh Arin
              </p>

              <h2 className="font-serif text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.04] font-bold tracking-tight text-[#241118]">
                Two Hearts, One Destiny —{' '}
                <span className="italic text-[#B81D3A]">
                  A Love Written by Allah
                </span>
              </h2>

              <p className="text-base md:text-[17px] leading-[1.75] text-[#5D3642] max-w-[54ch]">
                To the woman I want to spend forever with, my Salima. Every
                prayer, every lesson in patience, and every quiet smile has led
                us here — to the beginning of our forever.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#DFB899]">
              <div className="rounded-xl bg-[#FFF3E8] border border-[#DFB899] p-3.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#96142D]">
                  Sakinah
                </p>
                <p className="mt-1 text-xs text-[#5D3642]">
                  Peace beside you
                </p>
              </div>
              <div className="rounded-xl bg-[#FFF3E8] border border-[#DFB899] p-3.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8A5A06]">
                  Mawaddah
                </p>
                <p className="mt-1 text-xs text-[#5D3642]">
                  Devoted affection
                </p>
              </div>
              <div className="rounded-xl bg-[#FFF3E8] border border-[#DFB899] p-3.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2E101E]">
                  Rahmah
                </p>
                <p className="mt-1 text-xs text-[#5D3642]">
                  Lifelong mercy
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#letter"
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#B81D3A] text-white text-sm font-medium rounded-xl hover:bg-[#96142D] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Read My Letter</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href="#story"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#2E101E] bg-[#FFF3E8] text-[#241118] text-sm font-medium rounded-xl hover:bg-[#FBE6D4] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Our Story</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
