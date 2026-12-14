"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnimalSoundId } from "@/types/curriculum";

interface AudioSettings {
  muted: boolean;
  voiceEnabled: boolean;
  sfxEnabled: boolean;
  musicEnabled: boolean;
  volume: number; // 0 to 1
}

interface AudioContextValue {
  settings: AudioSettings;
  setMuted: (muted: boolean) => void;
  toggleMute: () => void;
  setVoiceEnabled: (enabled: boolean) => void;
  setSfxEnabled: (enabled: boolean) => void;
  setMusicEnabled: (enabled: boolean) => void;
  setVolume: (volume: number) => void;
  speak: (text: string, options?: { interrupt?: boolean; rate?: number }) => void;
  stopSpeaking: () => void;
  playTap: () => void;
  playSuccess: () => void;
  playTryAgain: () => void;
  playCelebrate: () => void;
  playAnimalSound: (animal: AnimalSoundId) => void;
}

const STORAGE_KEY = "taman-cilik-audio-v1";

const DEFAULT_SETTINGS: AudioSettings = {
  muted: false,
  voiceEnabled: true,
  sfxEnabled: true,
  musicEnabled: false,
  volume: 0.8,
};

const AudioCtx = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AudioSettings>(DEFAULT_SETTINGS);
  const [hydrated, setHydrated] = useState(false);

  const webAudioRef = useRef<globalThis.AudioContext | null>(null);
  const musicTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const musicStepRef = useRef(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AudioSettings>;
        setSettings((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings, hydrated]);

  const getWebAudio = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!webAudioRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof window.AudioContext })
          .webkitAudioContext;
      if (Ctx) {
        webAudioRef.current = new Ctx();
      }
    }
    if (webAudioRef.current && webAudioRef.current.state === "suspended") {
      webAudioRef.current.resume().catch(() => {});
    }
    return webAudioRef.current;
  }, []);

  const playTone = useCallback(
    (
      freq: number,
      duration: number,
      type: OscillatorType = "sine",
      delay = 0,
      gainScale = 0.25
    ) => {
      if (settings.muted || !settings.sfxEnabled) return;
      const ctx = getWebAudio();
      if (!ctx) return;

      const start = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);

      const peak = Math.max(0.01, settings.volume * gainScale);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(peak, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.03);
    },
    [getWebAudio, settings.muted, settings.sfxEnabled, settings.volume]
  );

  // Gentle soft kalimba lullaby loop when musicEnabled is true
  useEffect(() => {
    if (musicTimerRef.current) {
      clearInterval(musicTimerRef.current);
      musicTimerRef.current = null;
    }

    if (!hydrated || settings.muted || !settings.musicEnabled) {
      return;
    }

    const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 392.0];
    musicTimerRef.current = setInterval(() => {
      const ctx = getWebAudio();
      if (!ctx || ctx.state !== "running") return;
      const note = melody[musicStepRef.current % melody.length];
      musicStepRef.current += 1;
      const start = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(note, start);
      const peak = Math.max(0.005, settings.volume * 0.055);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(peak, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.7);
    }, 750);

    return () => {
      if (musicTimerRef.current) {
        clearInterval(musicTimerRef.current);
        musicTimerRef.current = null;
      }
    };
  }, [hydrated, settings.muted, settings.musicEnabled, settings.volume, getWebAudio]);

  const stopSpeaking = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }, []);

  const speak = useCallback(
    (text: string, options?: { interrupt?: boolean; rate?: number }) => {
      if (settings.muted || !settings.voiceEnabled) return;
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      try {
        if (options?.interrupt !== false) {
          window.speechSynthesis.cancel();
        }
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = "id-ID";
        utter.rate = options?.rate ?? 0.92;
        utter.pitch = 1.12;
        utter.volume = settings.volume;

        const voices = window.speechSynthesis.getVoices();
        const idVoice = voices.find((v) =>
          v.lang.toLowerCase().startsWith("id")
        );
        if (idVoice) {
          utter.voice = idVoice;
        }
        window.speechSynthesis.speak(utter);
      } catch {
        // graceful fallback when TTS is unavailable
      }
    },
    [settings.muted, settings.voiceEnabled, settings.volume]
  );

  const playTap = useCallback(() => {
    playTone(540, 0.09, "sine", 0, 0.16);
  }, [playTone]);

  const playSuccess = useCallback(() => {
    playTone(523.25, 0.14, "triangle", 0, 0.24);
    playTone(659.25, 0.14, "triangle", 0.09, 0.24);
    playTone(783.99, 0.26, "triangle", 0.18, 0.28);
  }, [playTone]);

  const playTryAgain = useCallback(() => {
    // Gentle soft warm double-chime — never a harsh negative buzzer!
    playTone(440, 0.16, "sine", 0, 0.14);
    playTone(493.88, 0.22, "sine", 0.12, 0.14);
  }, [playTone]);

  const playCelebrate = useCallback(() => {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.22, "triangle", idx * 0.1, 0.26);
    });
  }, [playTone]);

  const playAnimalSound = useCallback(
    (animal: AnimalSoundId) => {
      if (settings.muted) return;
      const phrases: Record<AnimalSoundId, string> = {
        cat: "Meong, meong!",
        duck: "Kwek, kwek, kwek!",
        dog: "Guk, guk!",
        cow: "Mooo!",
        bird: "Cuit, cuit, cuit!",
        frog: "Krok, krok!",
        lion: "Aum!",
        monkey: "Uu, aa, aa!",
      };
      // Play cute melodic cue + Indonesian animal voice
      if (animal === "bird") {
        playTone(1100, 0.08, "sine", 0, 0.16);
        playTone(1350, 0.1, "sine", 0.1, 0.16);
      } else if (animal === "duck") {
        playTone(420, 0.1, "sawtooth", 0, 0.08);
        playTone(400, 0.1, "sawtooth", 0.14, 0.08);
      } else if (animal === "cow") {
        playTone(165, 0.38, "triangle", 0, 0.2);
      } else {
        playTone(580, 0.12, "sine", 0, 0.14);
      }
      speak(phrases[animal], { interrupt: true, rate: 0.95 });
    },
    [playTone, settings.muted, speak]
  );

  const setMuted = useCallback((muted: boolean) => {
    if (muted) stopSpeaking();
    setSettings((s) => ({ ...s, muted }));
  }, [stopSpeaking]);

  const toggleMute = useCallback(() => {
    setSettings((s) => {
      if (!s.muted) stopSpeaking();
      return { ...s, muted: !s.muted };
    });
  }, [stopSpeaking]);

  const setVoiceEnabled = useCallback((voiceEnabled: boolean) => {
    if (!voiceEnabled) stopSpeaking();
    setSettings((s) => ({ ...s, voiceEnabled }));
  }, [stopSpeaking]);

  const setSfxEnabled = useCallback((sfxEnabled: boolean) => {
    setSettings((s) => ({ ...s, sfxEnabled }));
  }, []);

  const setMusicEnabled = useCallback((musicEnabled: boolean) => {
    setSettings((s) => ({ ...s, musicEnabled }));
  }, []);

  const setVolume = useCallback((volume: number) => {
    setSettings((s) => ({ ...s, volume: Math.min(1, Math.max(0, volume)) }));
  }, []);

  return (
    <AudioCtx.Provider
      value={{
        settings,
        setMuted,
        toggleMute,
        setVoiceEnabled,
        setSfxEnabled,
        setMusicEnabled,
        setVolume,
        speak,
        stopSpeaking,
        playTap,
        playSuccess,
        playTryAgain,
        playCelebrate,
        playAnimalSound,
      }}
    >
      {children}
    </AudioCtx.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioCtx);
  if (!ctx) {
    throw new Error("useAudio must be used inside AudioProvider");
  }
  return ctx;
}
