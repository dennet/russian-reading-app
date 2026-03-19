let bestVoice = null;
let voicesLoaded = false;

// Voice preference order — best quality first
const PREFERRED_VOICES = [
  'milena',       // macOS built-in, very natural
  'yuri',         // macOS alternative
  'google русский', // Chrome on desktop
  'microsoft irina', // Windows
  'microsoft pavel', // Windows
];

function pickBestRussianVoice(voices) {
  const russian = voices.filter(v => v.lang.startsWith('ru'));
  if (!russian.length) return null;

  for (const pref of PREFERRED_VOICES) {
    const match = russian.find(v => v.name.toLowerCase().includes(pref));
    if (match) return match;
  }

  // Prefer a localService (on-device) voice over a network one as fallback
  return russian.find(v => v.localService) || russian[0];
}

function loadVoices() {
  return new Promise(resolve => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length) {
      resolve(voices);
      return;
    }
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      resolve(window.speechSynthesis.getVoices());
    }, { once: true });
  });
}

export async function speak(text, rate = 0.8) {
  window.speechSynthesis.cancel();

  if (!voicesLoaded) {
    const voices = await loadVoices();
    bestVoice = pickBestRussianVoice(voices);
    voicesLoaded = true;
  }

  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ru-RU';
  u.rate = rate;
  if (bestVoice) u.voice = bestVoice;
  window.speechSynthesis.speak(u);
}
