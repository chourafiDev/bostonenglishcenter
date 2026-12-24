import { useEffect, useState } from 'react';

/** A little slower than normal speech, for A2 learners. */
const RATE = 0.85;

/** Clear American voices, best first. */
const PREFERRED_VOICES = ['Google US English', 'Microsoft Aria', 'Samantha'];

/** Null leaves the choice to the browser: its first voice can be a joke one. */
function pickVoice() {
  const voices = speechSynthesis.getVoices();
  for (const name of PREFERRED_VOICES) {
    const match = voices.find((voice) => voice.name.startsWith(name));
    if (match) return match;
  }
  return null;
}

/** Reads English text aloud with the browser's own voice, one text at a time. */
export function useSpeech() {
  const [speaking, setSpeaking] = useState<string | null>(null);

  useEffect(() => {
    // The first call makes the browser load its voices.
    window.speechSynthesis?.getVoices();
    return () => window.speechSynthesis?.cancel();
  }, []);

  function speak(text: string) {
    if (!window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.voice = pickVoice();
    utterance.rate = RATE;
    // A stopped text ends late, when another one may already be playing.
    const finish = () =>
      setSpeaking((current) => (current === text ? null : current));
    utterance.onend = finish;
    utterance.onerror = finish;

    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
    setSpeaking(text);
  }

  function stop() {
    window.speechSynthesis?.cancel();
    setSpeaking(null);
  }

  return {
    speaking,
    speak,
    toggle: (text: string) => (speaking === text ? stop() : speak(text)),
  };
}
