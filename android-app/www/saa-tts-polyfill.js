/* Android WebView Native TextToSpeech -> window.speechSynthesis Polyfill
   Hands full utterances directly to Android native TextToSpeech (which queues chunks natively via QUEUE_ADD)
   so long questions, options A/B/C/D, and chapters NEVER cut off mid-sentence. */
(function () {
  'use strict';
  if (window.__AG_NATIVE_TTS_POLYFILL) return;
  window.__AG_NATIVE_TTS_POLYFILL = true;

  var bridge = window.NativeTTS || window.RhelStudyBridge || window.AndroidBridge;
  if (!bridge || typeof bridge.speak !== 'function') return;

  var hasRealWebSpeech = ('speechSynthesis' in window) && typeof window.speechSynthesis.speak === 'function';
  if (hasRealWebSpeech) {
    try {
      if ((window.speechSynthesis.getVoices() || []).length > 0) return;
    } catch (_) {}
  }

  var seq = 0;
  var queue = [];
  var currentUtterance = null;
  var activeId = null;

  function speakNext() {
    if (currentUtterance) return;
    if (!queue.length) {
      synth.speaking = false;
      return;
    }
    currentUtterance = queue.shift();
    var text = String(currentUtterance.text || '').replace(/\s+/g, ' ').trim();
    if (!text) {
      var empty = currentUtterance;
      currentUtterance = null;
      if (typeof empty.onend === 'function') { try { empty.onend({}); } catch (_) {} }
      speakNext();
      return;
    }
    synth.speaking = true;
    activeId = 'ag_full_tts_' + (++seq);
    if (typeof currentUtterance.onstart === 'function') { try { currentUtterance.onstart({}); } catch (_) {} }
    var rate = Number(currentUtterance.rate || 1.0);
    if (isNaN(rate) || rate < 0.5) rate = 1.0;
    try {
      if (typeof bridge.speakEx === 'function') bridge.speakEx(text, rate, activeId);
      else bridge.speak(text);
    } catch (_) {
      window.__onNativeTtsEnd(activeId);
    }
  }

  window.__onNativeTtsEnd = function (id) {
    if (!activeId || (id && id !== activeId)) return;
    var finished = currentUtterance;
    currentUtterance = null;
    activeId = null;
    if (finished && typeof finished.onend === 'function') {
      try { finished.onend({}); } catch (_) {}
    }
    speakNext();
  };

  function PolyUtterance(text) {
    this.text = String(text || '');
    this.rate = 1.0;
    this.pitch = 1.0;
    this.volume = 1.0;
    this.lang = 'en-US';
    this.voice = null;
    this.onstart = null;
    this.onend = null;
    this.onerror = null;
  }

  var synth = {
    speaking: false,
    pending: false,
    paused: false,
    onvoiceschanged: null,
    getVoices: function () {
      return [{ name: 'Android Native Voice (Offline)', lang: 'en-US', voiceURI: 'native-android', default: true, localService: true }];
    },
    speak: function (utterance) {
      if (!utterance) return;
      queue.push(utterance);
      if (!currentUtterance) speakNext();
    },
    cancel: function () {
      queue = [];
      currentUtterance = null;
      activeId = null;
      synth.speaking = false;
      try {
        if (typeof bridge.stopSpeaking === 'function') bridge.stopSpeaking();
      } catch (_) {}
    },
    pause: function () { synth.cancel(); },
    resume: function () {}
  };

  try {
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: PolyUtterance, configurable: true, writable: true });
    Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true, writable: true });
  } catch (_) {
    window.SpeechSynthesisUtterance = PolyUtterance;
    window.speechSynthesis = synth;
  }
})();
