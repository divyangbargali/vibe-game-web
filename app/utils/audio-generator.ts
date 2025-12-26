import { BUTTON_PRESS_FREQUENCY, BUTTON_PRESS_DURATION, SUCCESS_FREQUENCY, SUCCESS_DURATION, MISS_FREQUENCY, MISS_DURATION, AUDIO_GAIN } from '@/app/types/game';

export const createAudioContext = (): AudioContext | null => {
  if (typeof window === 'undefined') return null;
  return new (window.AudioContext || (window as any).webkitAudioContext)();
};

export const playSound = (
  audioContext: AudioContext | null,
  frequency: number,
  duration: number,
  gain: number = AUDIO_GAIN
): void => {
  if (!audioContext) return;

  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
  oscillator.type = 'sine';

  gainNode.gain.setValueAtTime(gain, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
};

export const playButtonPressSound = (audioContext: AudioContext | null): void => {
  playSound(audioContext, BUTTON_PRESS_FREQUENCY, BUTTON_PRESS_DURATION);
};

export const playSuccessSound = (audioContext: AudioContext | null): void => {
  playSound(audioContext, SUCCESS_FREQUENCY, SUCCESS_DURATION);
};

export const playMissSound = (audioContext: AudioContext | null): void => {
  playSound(audioContext, MISS_FREQUENCY, MISS_DURATION);
};
