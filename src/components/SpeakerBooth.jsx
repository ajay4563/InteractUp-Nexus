import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Square, RotateCcw, Sparkles, Shuffle, CheckCircle2, Info } from 'lucide-react';
import CountdownTimer from './CountdownTimer';
import { SPEAKER_TOPICS } from '../data/interactupData';

const SAMPLE_LINES = [
  'Opening hook: Starting before you feel ready creates momentum that theory never builds...',
  'Key point: Practicing 30 seconds daily turns stage nervousness into structured clarity...',
  'Real example: Across student circles, peer feedback cuts filler words within two weeks...',
  'Closing takeaway: Confidence is built in the booth, not while waiting on the sidelines.',
];

/**
 * Interactive 30-Second Speaker Booth with random topics, live countdown, waveform animation,
 * optional browser speech capture, and simulated frontend diagnostic scorecard.
 */
export default function SpeakerBooth() {
  const [topicIndex, setTopicIndex] = useState(0);
  const [phase, setPhase] = useState('idle'); // idle | recording | completed
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [bars, setBars] = useState(() => Array.from({ length: 24 }, () => 18));
  const [notes, setNotes] = useState('');
  const [speechSupported, setSpeechSupported] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [metrics, setMetrics] = useState(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    setSpeechSupported(Boolean(SpeechRec));
  }, []);

  // Countdown + waveform loop while active
  useEffect(() => {
    if (phase !== 'recording') return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          finishSession();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const wave = setInterval(() => {
      setBars((prev) =>
        prev.map((_, i) => {
          const base = 20 + Math.sin(Date.now() / 160 + i * 0.6) * 26;
          return Math.max(12, Math.min(92, Math.round(base + Math.random() * 34)));
        })
      );
    }, 140);

    return () => {
      clearInterval(timer);
      clearInterval(wave);
    };
  }, [phase]);

  const stopSpeechRecognition = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore if already stopped
      }
      recognitionRef.current = null;
    }
  };

  const finishSession = () => {
    stopSpeechRecognition();
    setPhase('completed');
    setBars(Array.from({ length: 24 }, () => 18));

    setLiveTranscript((current) => {
      const combined = (current || notes || SAMPLE_LINES.join(' ')).trim();
      const words = combined.split(/\s+/).filter(Boolean);
      const wordCount = words.length;
      const fillerMatches = (combined.match(/\b(um|uh|like|basically|actually|so)\b/gi) || []).length;
      const simulatedWpm = Math.min(168, Math.max(112, wordCount > 8 ? Math.round(wordCount * 2.4) : 132));
      const fluency = Math.min(96, Math.max(74, 88 - fillerMatches * 3 + (wordCount > 12 ? 4 : 0)));
      const relevance = Math.min(95, Math.max(78, 86 + (topicIndex % 7)));

      setMetrics({
        fluency,
        relevance,
        wpm: simulatedWpm,
        fillers: fillerMatches,
        captured: combined,
      });
      return combined;
    });
  };

  const startChallenge = () => {
    const nextTopic = (topicIndex + 1 + Math.floor(Math.random() * (SPEAKER_TOPICS.length - 1))) % SPEAKER_TOPICS.length;
    setTopicIndex(nextTopic);
    setSecondsLeft(30);
    setLiveTranscript('');
    setMetrics(null);
    setPhase('recording');

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      try {
        const recognition = new SpeechRec();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';
        recognition.onresult = (event) => {
          let text = '';
          for (let i = 0; i < event.results.length; i += 1) {
            text += `${event.results[i][0].transcript} `;
          }
          setLiveTranscript(text.trim());
        };
        recognition.onerror = () => {
          // Graceful fallback to simulated practice prompt
        };
        recognition.start();
        recognitionRef.current = recognition;
      } catch {
        // Fallback if mic permission not granted
      }
    }
  };

  const resetBooth = () => {
    stopSpeechRecognition();
    setPhase('idle');
    setSecondsLeft(30);
    setMetrics(null);
    setLiveTranscript('');
    setBars(Array.from({ length: 24 }, () => 18));
  };

  const shuffleTopic = () => {
    setTopicIndex((prev) => (prev + 1) % SPEAKER_TOPICS.length);
  };

  return (
    <div className="glass-panel relative overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10">
      <div className="pointer-events-none absolute -top-24 right-10 h-60 w-60 rounded-full bg-electric-500/15 blur-3xl" />

      <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left Control & Live Stage */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-electric-400/30 bg-electric-500/10 px-3.5 py-1 text-xs font-semibold text-electric-400">
              <Mic className="h-3.5 w-3.5" />
              {phase === 'recording' ? 'Booth Live • Speak Now' : 'Interactive Practice Booth'}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1 text-[11px] font-medium text-amber-200">
              <Info className="h-3 w-3" />
              Simulated Frontend Diagnostic
            </span>
          </div>

          {/* Topic Card */}
          <div className="rounded-2xl border border-lavender-300/20 bg-[#080d22]/80 p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-lavender-300">
                Your Impromptu Topic
              </span>
              <button
                type="button"
                onClick={shuffleTopic}
                disabled={phase === 'recording'}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300 hover:text-white disabled:opacity-40 cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5" />
                Shuffle Topic
              </button>
            </div>
            <p className="mt-2 font-display text-lg sm:text-xl font-bold text-white leading-snug">
              &ldquo;{SPEAKER_TOPICS[topicIndex]}&rdquo;
            </p>
          </div>

          {/* Waveform + Timer */}
          <div className="flex flex-col sm:flex-row items-center gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <CountdownTimer secondsLeft={secondsLeft} totalSeconds={30} isRunning={phase === 'recording'} />

            <div className="flex-1 w-full space-y-3">
              <div className="flex h-16 items-end justify-between gap-1 rounded-xl bg-[#050816]/80 px-3 py-2 border border-white/5">
                {bars.map((h, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: `${phase === 'recording' ? h : 16}%` }}
                    transition={{ duration: 0.14 }}
                    className="w-1.5 rounded-full bg-gradient-to-t from-electric-500 via-violet-500 to-electric-400"
                  />
                ))}
              </div>
              <p className="text-xs text-slate-400">
                {phase === 'recording'
                  ? speechSupported
                    ? 'Listening via browser speech recognition (or jot key bullets below)...'
                    : 'Timer active — deliver your 30-second pitch aloud or type talking points below.'
                  : 'Click "Start 30s Challenge" to draw a fresh topic and run your timed rehearsal.'}
              </p>
            </div>
          </div>

          {/* Optional Talking Points / Transcript Preview */}
          <div>
            <label htmlFor="booth-notes" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Live Speech Notes / Transcript Capture
            </label>
            <textarea
              id="booth-notes"
              rows={2}
              value={liveTranscript || notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional: speak with mic enabled or type your 30s bullet outline to test scoring..."
              className="w-full rounded-xl border border-white/10 bg-[#060a1b] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-electric-400 focus:outline-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            {phase !== 'recording' ? (
              <button
                type="button"
                onClick={startChallenge}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric-500 via-violet-600 to-electric-400 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:scale-[1.02] cursor-pointer"
              >
                <Mic className="h-4 w-4" />
                <span>{phase === 'completed' ? 'Try Another 30s Round' : 'Start 30s Challenge'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={finishSession}
                className="inline-flex items-center gap-2 rounded-full bg-rose-500/90 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-rose-500 cursor-pointer"
              >
                <Square className="h-4 w-4" />
                <span>Finish &amp; Evaluate Now</span>
              </button>
            )}

            <button
              type="button"
              onClick={resetBooth}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-200 hover:bg-white/[0.08] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Right Diagnostic Scorecard */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-lavender-300/20 bg-[#060a1c]/90 p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-electric-400">
                  Up-Skilling Diagnostic
                </p>
                <h3 className="font-display text-lg font-bold text-white">Confidence Scorecard</h3>
              </div>
              <Sparkles className="h-5 w-5 text-lavender-300" />
            </div>

            <AnimatePresence mode="wait">
              {metrics ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 space-y-4"
                >
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>30s Round Completed (Simulated Diagnostic)</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="font-display text-2xl font-extrabold text-white">{metrics.fluency}%</div>
                      <div className="text-xs text-slate-400">Fluency Score</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="font-display text-2xl font-extrabold text-electric-400">{metrics.relevance}%</div>
                      <div className="text-xs text-slate-400">Topic Relevance</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="font-display text-2xl font-extrabold text-lavender-200">{metrics.wpm}</div>
                      <div className="text-xs text-slate-400">Pace (WPM)</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="font-display text-2xl font-extrabold text-white">{metrics.fillers}</div>
                      <div className="text-xs text-slate-400">Filler Words Detected</div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-3.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Evaluated Delivery Sample
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300 line-clamp-3">
                      {metrics.captured}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-5 space-y-4"
                >
                  <div className="grid grid-cols-2 gap-3">
                    {['Fluency Score', 'Topic Relevance', 'Pace (WPM)', 'Filler Words'].map((label) => (
                      <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                        <div className="font-display text-2xl font-extrabold text-slate-500">--</div>
                        <div className="text-xs text-slate-400">{label}</div>
                      </div>
                    ))}
                  </div>
                  <p className="rounded-2xl border border-dashed border-white/10 p-4 text-xs leading-relaxed text-slate-400">
                    Complete a 30-second rehearsal to inspect your simulated pacing, fluency, and filler-word breakdown.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
