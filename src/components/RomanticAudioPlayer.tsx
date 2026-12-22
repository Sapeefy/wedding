import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import {getRomanticTrackAudioData} from '../utils/romanticTrack';
import {
  clearCustomAudioFile,
  loadCustomAudioFile,
  saveCustomAudioFile,
} from '../utils/customAudioStore';

export interface RomanticAudioHandle {
  toggle: () => void;
  setCustomFile: (file: File) => Promise<void>;
}

interface RomanticAudioPlayerProps {
  onPlayingChange: (playing: boolean) => void;
  onTrackLabelChange?: (label: string) => void;
}

type AudioContextCtor = typeof AudioContext;

function getAudioContextConstructor(): AudioContextCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as Window & {webkitAudioContext?: AudioContextCtor};
  return window.AudioContext ?? win.webkitAudioContext ?? null;
}

export const RomanticAudioPlayer = forwardRef<
  RomanticAudioHandle,
  RomanticAudioPlayerProps
>(function RomanticAudioPlayer({onPlayingChange, onTrackLabelChange}, ref) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const audioBufferRef = useRef<AudioBuffer | null>(null);
  const isPlayingRef = useRef(false);
  const userToggledRef = useRef(false);
  const [customTrackUrl, setCustomTrackUrl] = useState<string | null>(null);

  const stopSynth = useCallback(() => {
    const source = sourceNodeRef.current;
    sourceNodeRef.current = null;
    if (source) {
      try {
        source.stop();
        source.disconnect();
      } catch {
        // Ignore already-stopped source errors
      }
    }
  }, []);

  const ensureAudioContext = useCallback(() => {
    const Ctor = getAudioContextConstructor();
    if (!Ctor) return null;
    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      const ctx = new Ctor();
      const gain = ctx.createGain();
      gain.gain.value = 0.85;
      gain.connect(ctx.destination);
      audioCtxRef.current = ctx;
      gainNodeRef.current = gain;
      audioBufferRef.current = null;
    }
    return audioCtxRef.current;
  }, []);

  const startSynth = useCallback(async (): Promise<boolean> => {
    const ctx = ensureAudioContext();
    const gain = gainNodeRef.current;
    if (!ctx || !gain) return false;

    try {
      // Resume synchronously inside gesture stack so iOS/Safari unlocks immediately
      const resumePromise =
        ctx.state === 'suspended' ? ctx.resume() : Promise.resolve();

      if (!audioBufferRef.current) {
        const track = getRomanticTrackAudioData();
        const buffer = ctx.createBuffer(2, track.left.length, track.sampleRate);
        buffer.copyToChannel(new Float32Array(track.left), 0);
        buffer.copyToChannel(new Float32Array(track.right), 1);
        audioBufferRef.current = buffer;
      }

      stopSynth();
      const source = ctx.createBufferSource();
      source.buffer = audioBufferRef.current;
      source.loop = true;
      source.connect(gain);

      const now = ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.85, now + 0.25);

      source.start(0);
      sourceNodeRef.current = source;

      await resumePromise;
      if (ctx.state === 'running') {
        isPlayingRef.current = true;
        onPlayingChange(true);
        return true;
      }
      stopSynth();
      return false;
    } catch {
      stopSynth();
      return false;
    }
  }, [ensureAudioContext, onPlayingChange, stopSynth]);

  const pauseAll = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
    stopSynth();
    isPlayingRef.current = false;
    onPlayingChange(false);
  }, [onPlayingChange, stopSynth]);

  const startPlayback = useCallback(async (): Promise<boolean> => {
    const audio = audioRef.current;
    if (customTrackUrl && audio) {
      stopSynth();
      try {
        audio.volume = 0.85;
        await audio.play();
        isPlayingRef.current = true;
        onPlayingChange(true);
        return true;
      } catch {
        // Custom saved file could not play — clear it and fall back cleanly
        void clearCustomAudioFile();
        setCustomTrackUrl((prev) => {
          if (prev && prev.startsWith('blob:')) {
            URL.revokeObjectURL(prev);
          }
          return null;
        });
      }
    }
    return startSynth();
  }, [customTrackUrl, onPlayingChange, startSynth, stopSynth]);

  // Load any previously saved custom song file from IndexedDB
  useEffect(() => {
    let cancelled = false;
    loadCustomAudioFile().then((saved) => {
      if (cancelled || !saved) return;
      setCustomTrackUrl(saved.url);
      onTrackLabelChange?.(saved.name);
    });
    return () => {
      cancelled = true;
    };
  }, [onTrackLabelChange]);

  // Keep <audio> element state synchronized for custom tracks
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.85;

    const handlePlay = () => {
      isPlayingRef.current = true;
      onPlayingChange(true);
    };
    const handlePause = () => {
      if (!sourceNodeRef.current) {
        isPlayingRef.current = false;
        onPlayingChange(false);
      }
    };
    const handleEnded = () => {
      audio.currentTime = 0;
      audio.play().catch(() => {
        void startSynth();
      });
    };
    const handleError = () => {
      if (customTrackUrl) {
        void clearCustomAudioFile();
        setCustomTrackUrl((prev) => {
          if (prev && prev.startsWith('blob:')) {
            URL.revokeObjectURL(prev);
          }
          return null;
        });
        if (isPlayingRef.current) {
          void startSynth();
        }
      }
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);
    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [customTrackUrl, onPlayingChange, startSynth]);

  // Automatically begin playback on first user interaction with the page
  useEffect(() => {
    let attempting = false;

    const detach = () => {
      window.removeEventListener('pointerdown', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
    };

    const handleFirstInteraction = (e: Event) => {
      if (attempting || isPlayingRef.current || userToggledRef.current) {
        if (isPlayingRef.current || userToggledRef.current) detach();
        return;
      }

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-music-toggle="true"]')) {
        return;
      }

      attempting = true;
      void startPlayback().then((ok) => {
        attempting = false;
        if (ok) {
          detach();
        }
      });
    };

    window.addEventListener('pointerdown', handleFirstInteraction, true);
    window.addEventListener('keydown', handleFirstInteraction, true);
    window.addEventListener('touchstart', handleFirstInteraction, true);

    return detach;
  }, [startPlayback]);

  // Cleanup Web Audio context on unmount
  useEffect(() => {
    return () => {
      stopSynth();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopSynth]);

  useImperativeHandle(
    ref,
    () => ({
      toggle: () => {
        userToggledRef.current = true;
        if (isPlayingRef.current) {
          pauseAll();
        } else {
          void startPlayback();
        }
      },
      setCustomFile: async (file: File) => {
        const saved = await saveCustomAudioFile(file);
        stopSynth();
        setCustomTrackUrl((prev) => {
          if (prev && prev.startsWith('blob:')) {
            URL.revokeObjectURL(prev);
          }
          return saved.url;
        });
        onTrackLabelChange?.(saved.name);
        userToggledRef.current = true;
        window.setTimeout(() => {
          const audio = audioRef.current;
          if (!audio) return;
          audio.volume = 0.85;
          audio.play().catch(() => {
            void startSynth();
          });
        }, 60);
      },
    }),
    [onTrackLabelChange, pauseAll, startPlayback, startSynth, stopSynth],
  );

  return (
    <audio
      ref={audioRef}
      src={customTrackUrl ?? undefined}
      loop
      preload="auto"
      className="hidden"
      aria-hidden="true"
    />
  );
});
