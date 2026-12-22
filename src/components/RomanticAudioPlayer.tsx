import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import {getRomanticTrackUrl} from '../utils/romanticTrack';
import {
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

export const RomanticAudioPlayer = forwardRef<
  RomanticAudioHandle,
  RomanticAudioPlayerProps
>(function RomanticAudioPlayer({onPlayingChange, onTrackLabelChange}, ref) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userToggledRef = useRef(false);
  const defaultTrackUrl = useMemo(() => {
    try {
      return getRomanticTrackUrl();
    } catch {
      return '';
    }
  }, []);
  const [customTrackUrl, setCustomTrackUrl] = useState<string | null>(null);

  const activeSrc = customTrackUrl ?? defaultTrackUrl;

  // Load any previously saved custom song file (e.g., user's own "Perfect" MP3) from IndexedDB
  useEffect(() => {
    let cancelled = false;
    loadCustomAudioFile().then((saved) => {
      if (cancelled || !saved) return;
      const wasPlaying = Boolean(audioRef.current && !audioRef.current.paused);
      setCustomTrackUrl(saved.url);
      onTrackLabelChange?.(saved.name);
      if (wasPlaying) {
        window.setTimeout(() => {
          audioRef.current?.play().catch(() => {});
        }, 50);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [onTrackLabelChange]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.45;

    const handlePlay = () => onPlayingChange(true);
    const handlePause = () => onPlayingChange(false);
    // Guarantee continuous playback across all browsers even if loop attribute stalls
    const handleEnded = () => {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [onPlayingChange]);

  // Automatically begin continuous playback on first page interaction
  useEffect(() => {
    let started = false;

    const detach = () => {
      window.removeEventListener('pointerdown', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
    };

    const handleFirstInteraction = (e: Event) => {
      if (started || userToggledRef.current) {
        detach();
        return;
      }

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-music-toggle="true"]')) {
        return;
      }

      const audio = audioRef.current;
      if (!audio) return;

      started = true;
      detach();
      audio.play().catch(() => {
        started = false;
      });
    };

    window.addEventListener('pointerdown', handleFirstInteraction, true);
    window.addEventListener('keydown', handleFirstInteraction, true);
    window.addEventListener('touchstart', handleFirstInteraction, true);

    return detach;
  }, []);

  useImperativeHandle(ref, () => ({
    toggle: () => {
      userToggledRef.current = true;
      const audio = audioRef.current;
      if (!audio) return;
      if (audio.paused) {
        audio.play().catch(() => {});
      } else {
        audio.pause();
      }
    },
    setCustomFile: async (file: File) => {
      const saved = await saveCustomAudioFile(file);
      setCustomTrackUrl((prev) => {
        if (prev && prev.startsWith('blob:')) {
          URL.revokeObjectURL(prev);
        }
        return saved.url;
      });
      onTrackLabelChange?.(saved.name);
      userToggledRef.current = true;
      window.setTimeout(() => {
        audioRef.current?.play().catch(() => {});
      }, 60);
    },
  }));

  return (
    <audio
      ref={audioRef}
      src={activeSrc}
      loop
      preload="auto"
      className="hidden"
      aria-hidden="true"
    />
  );
});
