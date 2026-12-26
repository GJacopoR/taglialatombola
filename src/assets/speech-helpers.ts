export interface Phrase {
  ISOcode: string;
  text: string;
}

const isSpeechAvailable = (): boolean => "speechSynthesis" in window;

// yes, this because I really appreciate Luca's voice
const FAVOURITE_VOICE = "Luca";

const getVoice = (ISOcode: string): SpeechSynthesisVoice | null => {
  const voices: SpeechSynthesisVoice[] = window.speechSynthesis.getVoices();

  // some Android devices write it_IT instead of it-IT
  const hasLang = (voice: SpeechSynthesisVoice, lang: string): boolean =>
    voice.lang.replace("_", "-").startsWith(lang);

  return (
    voices.find((voice) => voice.name === FAVOURITE_VOICE && hasLang(voice, ISOcode)) ||
    voices.find((voice) => hasLang(voice, ISOcode)) ||
    voices.find((voice) => hasLang(voice, ISOcode.substring(0, 2))) ||
    null
  );
};

// browsers start loading the voices only when they're asked for, so it's better to do it before the first call
export const loadVoices = (): void => {
  isSpeechAvailable() && window.speechSynthesis.getVoices();
};

export const stopSpeaking = (): void => {
  if (!isSpeechAvailable()) return;

  const { pending, speaking } = window.speechSynthesis;

  // on Android an useless cancel can silence the call that comes right after
  (pending || speaking) && window.speechSynthesis.cancel();
};

// What is being said gets interrupted, otherwise the calls would queue up and stay behind the game
export const speak = (phrases: Phrase[]): void => {
  if (!isSpeechAvailable()) return;

  stopSpeaking();

  phrases.forEach(({ ISOcode, text }) => {
    const utterance: SpeechSynthesisUtterance = new SpeechSynthesisUtterance(text);

    utterance.voice = getVoice(ISOcode);
    utterance.rate = utterance.voice?.name === FAVOURITE_VOICE ? 0.25 : 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.lang = ISOcode;

    window.speechSynthesis.speak(utterance);
  });
};
