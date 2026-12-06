import { useState, useRef, useEffect, useCallback } from 'react';
import { acquireSharedAudioContext, releaseSharedAudioContext } from '../utils/sharedAudioContext';
import { getIntlLocale } from '../i18n';
import type { Language } from '../types';

export interface UseVoiceSearchOptions {
  language: Language;
  onTranscript: (text: string, isFinal: boolean) => void;
  onError?: (code: 'permission_denied' | 'no_match' | 'unavailable' | 'aborted' | 'unknown', message?: string) => void;
}

export interface UseVoiceSearchResult {
  isListening: boolean;
  audioLevel: number;
  audioBands: number[];
  startListening: () => void;
  stopListening: () => void;
  toggleListening: () => void;
}

const ZERO_BANDS = [0, 0, 0, 0, 0];

export function useVoiceSearch({
  language,
  onTranscript,
  onError,
}: UseVoiceSearchOptions): UseVoiceSearchResult {
  const [isListening, setIsListening] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [audioBands, setAudioBands] = useState<number[]>(ZERO_BANDS);

  const webRecognitionRef = useRef<any>(null);
  const isListeningRef = useRef(false);
  const targetLevelRef = useRef(0);
  const smoothedLevelRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);

  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const freqDataRef = useRef<Uint8Array | null>(null);

  const onTranscriptRef = useRef(onTranscript);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onTranscriptRef.current = onTranscript;
  }, [onTranscript]);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  const stopAudioMeter = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    if (mediaStreamRef.current) {
      try {
        mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      } catch {}
      mediaStreamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current = null;
      releaseSharedAudioContext('voice-search');
    }
    analyserRef.current = null;
    freqDataRef.current = null;
    targetLevelRef.current = 0;
    smoothedLevelRef.current = 0;
    setAudioLevel(0);
    setAudioBands(ZERO_BANDS);
  }, []);

  const startReactiveLoop = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
    }

    let lastCommit = 0;
    const tick = (now: number) => {
      if (!isListeningRef.current) return;

      const analyser = analyserRef.current;
      const freqData = freqDataRef.current;

      if (analyser && freqData) {
        analyser.getByteFrequencyData(freqData as Uint8Array<ArrayBuffer>);
        const bandRanges: Array<[number, number]> = [
          [1, 3],
          [3, 6],
          [6, 11],
          [11, 18],
          [18, 28],
        ];
        const nextBands = bandRanges.map(([start, end]) => {
          let sum = 0;
          const safeEnd = Math.min(end, freqData.length);
          const count = Math.max(1, safeEnd - start);
          for (let i = start; i < safeEnd; i++) {
            sum += freqData[i];
          }
          return Math.min(1, (sum / count) / 170);
        });
        const avg = nextBands.reduce((a, b) => a + b, 0) / nextBands.length;
        smoothedLevelRef.current = smoothedLevelRef.current * 0.55 + avg * 0.45;

        if (now - lastCommit >= 45) {
          lastCommit = now;
          setAudioLevel(smoothedLevelRef.current);
          setAudioBands(nextBands);
        }
      } else {
        // Native Android SpeechRecognizer path: smoothly interpolate targetLevelRef into 5 reactive bands
        const target = targetLevelRef.current;
        const prev = smoothedLevelRef.current;
        const alpha = target > prev ? 0.55 : 0.22;
        const next = prev + (target - prev) * alpha;
        smoothedLevelRef.current = next;

        if (now - lastCommit >= 45) {
          lastCommit = now;
          const phase = now / 140;
          const weights = [0.68, 0.92, 1.0, 0.86, 0.72];
          const nextBands = weights.map((w, idx) => {
            const ripple = 0.08 * Math.sin(phase + idx * 1.15);
            const activeFloor = Math.max(0.06, next);
            return Math.max(0.04, Math.min(1, activeFloor * w + ripple * (0.35 + next * 0.65)));
          });
          setAudioLevel(next);
          setAudioBands(nextBands);
        }
      }

      rafIdRef.current = requestAnimationFrame(tick);
    };

    rafIdRef.current = requestAnimationFrame(tick);
  }, []);

  const tryStartBrowserMicMeter = useCallback(async () => {
    try {
      if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) return;
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!isListeningRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      const ctx = acquireSharedAudioContext('voice-search');
      if (!ctx) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.72;
      source.connect(analyser);

      mediaStreamRef.current = stream;
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      freqDataRef.current = new Uint8Array(analyser.frequencyBinCount);
    } catch {
      // Concurrent mic access not permitted in this browser; fallback level animation remains active
    }
  }, []);

  const setListeningState = useCallback(
    (next: boolean) => {
      isListeningRef.current = next;
      setIsListening(next);
      if (next) {
        startReactiveLoop();
      } else {
        stopAudioMeter();
      }
    },
    [startReactiveLoop, stopAudioMeter]
  );

  const cleanupCallbacks = useCallback(() => {
    if (typeof window === 'undefined') return;
    delete window.onAndroidVoiceSearchState;
    delete window.onAndroidVoiceSearchRms;
    delete window.onAndroidVoiceSearchResult;
    delete window.onAndroidVoiceSearchError;
  }, []);

  const stopListening = useCallback(() => {
    if (!isListeningRef.current) return;
    setListeningState(false);

    if (typeof window !== 'undefined' && window.AndroidVoiceSearch?.stopListening) {
      try {
        window.AndroidVoiceSearch.stopListening();
      } catch {}
    }

    if (webRecognitionRef.current) {
      try {
        webRecognitionRef.current.stop();
      } catch {}
      webRecognitionRef.current = null;
    }

    cleanupCallbacks();
  }, [cleanupCallbacks, setListeningState]);

  const startListening = useCallback(() => {
    if (typeof window === 'undefined') return;
    if (isListeningRef.current) {
      stopListening();
      return;
    }

    // 1. Prefer Native Android SpeechRecognizer bridge when available
    if (window.AndroidVoiceSearch?.isAvailable?.()) {
      setListeningState(true);

      window.onAndroidVoiceSearchState = (state: string) => {
        if (state === 'stopped' || state === 'idle') {
          setListeningState(false);
          cleanupCallbacks();
        } else if (state === 'listening' || state === 'speech_start') {
          if (!isListeningRef.current) {
            setListeningState(true);
          }
          if (state === 'speech_start') {
            targetLevelRef.current = Math.max(targetLevelRef.current, 0.45);
          }
        }
      };

      window.onAndroidVoiceSearchRms = (level: number) => {
        if (!isListeningRef.current) return;
        const clamped = Number.isFinite(level) ? Math.max(0, Math.min(1, level)) : 0;
        targetLevelRef.current = clamped;
      };

      window.onAndroidVoiceSearchResult = (transcript: string, isFinal: boolean) => {
        if (transcript) {
          onTranscriptRef.current(transcript, isFinal);
        }
        if (isFinal) {
          setListeningState(false);
          cleanupCallbacks();
        }
      };

      window.onAndroidVoiceSearchError = (code: string, message: string) => {
        setListeningState(false);
        cleanupCallbacks();
        if (code === 'permission_denied') {
          onErrorRef.current?.('permission_denied', message);
        } else if (code === 'no_match' || code === 'timeout') {
          onErrorRef.current?.('no_match', message);
        } else if (code === 'unavailable') {
          onErrorRef.current?.('unavailable', message);
        } else if (code === 'aborted') {
          onErrorRef.current?.('aborted', message);
        } else {
          onErrorRef.current?.('unknown', message);
        }
      };

      try {
        window.AndroidVoiceSearch.startListening(language);
      } catch {
        setListeningState(false);
        cleanupCallbacks();
        onErrorRef.current?.('unavailable');
      }
      return;
    }

    // 2. Fallback to standard Web Speech API (Chrome / Desktop browsers) + Web Audio spectrum meter
    const SpeechRecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognitionCtor) {
      try {
        const recognition = new SpeechRecognitionCtor();
        recognition.lang = getIntlLocale(language);
        recognition.interimResults = true;
        recognition.continuous = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
          setListeningState(true);
          void tryStartBrowserMicMeter();
        };

        recognition.onsoundstart = () => {
          targetLevelRef.current = Math.max(targetLevelRef.current, 0.55);
        };

        recognition.onspeechstart = () => {
          targetLevelRef.current = Math.max(targetLevelRef.current, 0.78);
        };

        recognition.onsoundend = () => {
          targetLevelRef.current = 0.12;
        };

        recognition.onresult = (event: any) => {
          targetLevelRef.current = Math.max(targetLevelRef.current, 0.65);
          let combined = '';
          let hasFinal = false;
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const res = event.results[i];
            combined += res[0]?.transcript || '';
            if (res.isFinal) {
              hasFinal = true;
            }
          }
          const trimmed = combined.trim();
          if (trimmed) {
            onTranscriptRef.current(trimmed, hasFinal);
          }
          if (hasFinal) {
            setListeningState(false);
            webRecognitionRef.current = null;
          }
        };

        recognition.onerror = (event: any) => {
          const err = event?.error || '';
          setListeningState(false);
          webRecognitionRef.current = null;
          if (err === 'not-allowed' || err === 'service-not-allowed') {
            onErrorRef.current?.('permission_denied');
          } else if (err === 'no-speech') {
            onErrorRef.current?.('no_match');
          } else if (err === 'aborted') {
            onErrorRef.current?.('aborted');
          } else {
            onErrorRef.current?.('unknown', err);
          }
        };

        recognition.onend = () => {
          setListeningState(false);
          webRecognitionRef.current = null;
        };

        webRecognitionRef.current = recognition;
        setListeningState(true);
        recognition.start();
        return;
      } catch {
        setListeningState(false);
        webRecognitionRef.current = null;
      }
    }

    // 3. Speech recognition unavailable in this environment
    onErrorRef.current?.('unavailable');
  }, [cleanupCallbacks, language, setListeningState, stopListening, tryStartBrowserMicMeter]);

  const toggleListening = useCallback(() => {
    if (isListeningRef.current) {
      stopListening();
    } else {
      startListening();
    }
  }, [startListening, stopListening]);

  useEffect(() => {
    return () => {
      if (isListeningRef.current) {
        if (typeof window !== 'undefined' && window.AndroidVoiceSearch?.stopListening) {
          try {
            window.AndroidVoiceSearch.stopListening();
          } catch {}
        }
        if (webRecognitionRef.current) {
          try {
            webRecognitionRef.current.stop();
          } catch {}
          webRecognitionRef.current = null;
        }
        cleanupCallbacks();
      }
      stopAudioMeter();
    };
  }, [cleanupCallbacks, stopAudioMeter]);

  return {
    isListening,
    audioLevel,
    audioBands,
    startListening,
    stopListening,
    toggleListening,
  };
}
