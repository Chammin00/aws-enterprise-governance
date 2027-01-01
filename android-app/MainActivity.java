package com.chasehamilton.awscertsuite;

import android.media.AudioAttributes;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;
import java.util.Locale;

public class MainActivity extends BridgeActivity implements TextToSpeech.OnInitListener {
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private boolean ttsFallbackTried = false;
    private String pendingText = null;
    private float pendingRate = 1.0f;
    private String pendingId = "aws_tts";
    private volatile String activeUtteranceId = null;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        tts = new TextToSpeech(this, this);
        if (this.bridge != null && this.bridge.getWebView() != null) {
            WebView wv = this.bridge.getWebView();
            wv.getSettings().setCacheMode(android.webkit.WebSettings.LOAD_NO_CACHE);
            wv.clearCache(true);
            NativeTtsBridge jsBridge = new NativeTtsBridge();
            wv.addJavascriptInterface(jsBridge, "NativeTTS");
            wv.addJavascriptInterface(jsBridge, "RhelStudyBridge");
        }
    }

    @Override
    public void onInit(int status) {
        if (status == TextToSpeech.SUCCESS && tts != null) {
            tts.setLanguage(Locale.US);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                tts.setAudioAttributes(new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_MEDIA)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                    .build());
            }
            tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String utteranceId) {}
                @Override public void onDone(String utteranceId) {
                    if (utteranceId != null && utteranceId.equals(activeUtteranceId)) {
                        activeUtteranceId = null;
                        notifyJsTtsEnd(utteranceId);
                    }
                }
                @Override public void onError(String utteranceId) {
                    if (utteranceId != null && utteranceId.equals(activeUtteranceId)) {
                        activeUtteranceId = null;
                        notifyJsTtsEnd(utteranceId);
                    }
                }
                @Override public void onStop(String utteranceId, boolean interrupted) {
                    // Do not advance JS queue on interrupted/stopped chunks
                }
            });
            ttsReady = true;
            if (pendingText != null) {
                String t = pendingText;
                float r = pendingRate;
                String id = pendingId;
                pendingText = null;
                speakNative(t, r, id);
            }
        } else if (!ttsFallbackTried) {
            ttsFallbackTried = true;
            try { if (tts != null) tts.shutdown(); } catch (Exception ignored) {}
            tts = new TextToSpeech(this, this, "com.google.android.tts");
        }
    }

    private void notifyJsTtsEnd(String utteranceId) {
        final String safeId = utteranceId == null ? "" : utteranceId.replace("\\", "\\\\").replace("'", "\\'");
        runOnUiThread(() -> {
            if (this.bridge != null && this.bridge.getWebView() != null) {
                this.bridge.getWebView().evaluateJavascript(
                    "if(window.__onNativeTtsEnd){window.__onNativeTtsEnd('" + safeId + "');}",
                    null
                );
            }
        });
    }

    private java.util.List<String> splitSpeechChunks(String text, int maxLen) {
        java.util.List<String> out = new java.util.ArrayList<>();
        if (text == null) return out;
        String clean = text.replaceAll("\\s+", " ").trim();
        if (clean.isEmpty()) return out;
        if (clean.length() <= maxLen) {
            out.add(clean);
            return out;
        }
        int start = 0;
        while (start < clean.length()) {
            int end = Math.min(start + maxLen, clean.length());
            if (end < clean.length()) {
                int p = clean.lastIndexOf(". ", end);
                int q = clean.lastIndexOf("? ", end);
                int b = clean.lastIndexOf("! ", end);
                int best = Math.max(p, Math.max(q, b));
                if (best > start + 200) {
                    end = best + 1;
                } else {
                    int sp = clean.lastIndexOf(' ', end);
                    if (sp > start + 200) end = sp;
                }
            }
            String part = clean.substring(start, end).trim();
            if (!part.isEmpty()) out.add(part);
            start = end;
        }
        return out;
    }

    private void speakNative(String text, float rate, String utteranceId) {
        runOnUiThread(() -> {
            if (!ttsReady || tts == null) {
                pendingText = text;
                pendingRate = rate;
                pendingId = utteranceId;
                return;
            }
            java.util.List<String> chunks = splitSpeechChunks(text, 320);
            if (chunks.isEmpty()) {
                notifyJsTtsEnd(utteranceId);
                return;
            }
            float clamped = Math.max(0.5f, Math.min(2.0f, rate));
            tts.setSpeechRate(clamped);
            activeUtteranceId = utteranceId;
            Bundle params = new Bundle();
            params.putInt(TextToSpeech.Engine.KEY_PARAM_STREAM, android.media.AudioManager.STREAM_MUSIC);
            for (int i = 0; i < chunks.size(); i++) {
                int mode = (i == 0) ? TextToSpeech.QUEUE_FLUSH : TextToSpeech.QUEUE_ADD;
                String uid = (i == chunks.size() - 1) ? utteranceId : (utteranceId + "_part_" + i);
                tts.speak(chunks.get(i), mode, params, uid);
            }
        });
    }

    @Override
    public void onDestroy() {
        if (tts != null) {
            tts.stop();
            tts.shutdown();
            tts = null;
        }
        super.onDestroy();
    }

    private final class NativeTtsBridge {
        @JavascriptInterface
        public void speak(String text) {
            speakNative(text, 1.0f, "aws_tts");
        }

        @JavascriptInterface
        public void speakEx(String text, float rate, String utteranceId) {
            speakNative(text, rate, utteranceId);
        }

        @JavascriptInterface
        public void stopSpeaking() {
            pendingText = null;
            activeUtteranceId = null;
            runOnUiThread(() -> { if (tts != null) tts.stop(); });
        }

        @JavascriptInterface
        public void setKeepScreenOn(boolean keepOn) {
            runOnUiThread(() -> {
                if (keepOn) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            });
        }
    }
}
