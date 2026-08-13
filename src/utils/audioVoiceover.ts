// Web Audio & Speech Synthesis engine tailored for energetic Sudanese commercial advertising

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Plays an energetic brassy promotional chime / drum hit intro
 */
export function playCommercialIntroSound() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Rich chord synth hit
    const freqs = [220, 277.18, 329.63, 440, 554.37];
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = i % 2 === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.05, now + 0.3);

      gain.gain.setValueAtTime(0.15 / (i + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8 + i * 0.1);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + i * 0.04);
      osc.stop(now + 1.2);
    });

    // Energetic percussion beat
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let j = 0; j < noiseBuffer.length; j++) {
      output[j] = Math.random() * 2 - 1;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1200;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.3, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);

    whiteNoise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);

    whiteNoise.start(now);
  } catch {
    // Graceful fallback if audio context is blocked
  }
}

/**
 * Speaks the Sudanese commercial script using Arabic SpeechSynthesis with enthusiastic male cadence
 */
export function speakSudaneseCommercial(
  text: string,
  onStart?: () => void,
  onEnd?: () => void,
  onError?: (err: unknown) => void
): { stop: () => void } {
  if (!('speechSynthesis' in window)) {
    onError?.(new Error('متصفحك لا يدعم توليد الصوت مباشرة، لكن يمكنك قراءة النص الإعلاني أو نسخه!'));
    return { stop: () => {} };
  }

  window.speechSynthesis.cancel();
  playCommercialIntroSound();

  // Give short 300ms delay for intro sound to kick in
  const timeoutId = setTimeout(() => {
    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-SA'; // Arabic base
      utterance.rate = 1.08; // slightly brisk and energetic
      utterance.pitch = 0.92; // masculine, confident, energetic deep voice
      utterance.volume = 1.0;

      // Find best Arabic male voice if available in browser
      const voices = window.speechSynthesis.getVoices();
      const arabicVoice = voices.find(v => (v.lang.startsWith('ar') && (v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('tariq') || v.name.toLowerCase().includes('naif') || v.name.toLowerCase().includes('maged')))) 
        || voices.find(v => v.lang.startsWith('ar'));

      if (arabicVoice) {
        utterance.voice = arabicVoice;
      }

      utterance.onstart = () => {
        onStart?.();
      };

      utterance.onend = () => {
        onEnd?.();
      };

      utterance.onerror = (e) => {
        onError?.(e);
        onEnd?.();
      };

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      onError?.(e);
      onEnd?.();
    }
  }, 350);

  return {
    stop: () => {
      clearTimeout(timeoutId);
      window.speechSynthesis.cancel();
      onEnd?.();
    }
  };
}
