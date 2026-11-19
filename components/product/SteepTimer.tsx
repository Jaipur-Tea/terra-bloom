"use client";

import { useCallback, useEffect, useState } from "react";

const PRESETS = [
  { label: "5:00", seconds: 300 },
  { label: "6:00", seconds: 360 },
  { label: "10:00", seconds: 600 },
] as const;

const RADIUS = 50;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function playGentleChime() {
  try {
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtor) return;

    const ctx = new AudioCtor();
    const now = ctx.currentTime;

    [528, 792].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.12);
      gain.gain.setValueAtTime(0.0001, now + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.08, now + i * 0.12 + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.12 + 1.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.12);
      osc.stop(now + i * 0.12 + 1.45);
    });
  } catch {
    // Web Audio blocked or unavailable — silent visual completion still works.
  }
}

export default function SteepTimer({
  defaultSeconds = 300,
  teaName,
  covered = true,
}: {
  defaultSeconds?: number;
  teaName?: string;
  covered?: boolean;
}) {
  const [totalSeconds, setTotalSeconds] = useState(defaultSeconds);
  const [remaining, setRemaining] = useState(defaultSeconds);
  const [running, setRunning] = useState(false);
  const [muted, setMuted] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    if (!running) return;

    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setRunning(false);
          setAnnouncement("Steep complete. Strain the flowers and pour.");
          if (!muted) playGentleChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [running, muted]);

  const selectPreset = useCallback((seconds: number) => {
    setRunning(false);
    setTotalSeconds(seconds);
    setRemaining(seconds);
    setAnnouncement(`Timer set to ${formatClock(seconds)}.`);
  }, []);

  const toggleRun = useCallback(() => {
    if (remaining === 0) {
      setRemaining(totalSeconds);
      setRunning(true);
      setAnnouncement("Steep timer started.");
      return;
    }
    setRunning((prev) => {
      const next = !prev;
      setAnnouncement(next ? "Steep timer started." : "Steep timer paused.");
      return next;
    });
  }, [remaining, totalSeconds]);

  const reset = useCallback(() => {
    setRunning(false);
    setRemaining(totalSeconds);
    setAnnouncement(`Steep timer reset to ${formatClock(totalSeconds)}.`);
  }, [totalSeconds]);

  const progress = totalSeconds > 0 ? remaining / totalSeconds : 0;
  const dashOffset = CIRCUMFERENCE * (1 - progress);
  const statusLabel =
    remaining === 0
      ? "Ready to pour"
      : running
        ? covered
          ? "Steeping · keep covered"
          : "Steeping"
        : remaining < totalSeconds
          ? "Paused"
          : teaName
            ? `${teaName} timer`
            : "Steep timer";

  return (
    <div className="flex flex-col items-center text-center">
      <p className="smallcaps text-micro tracking-[0.16em] text-tb-ink/70">
        {statusLabel}
      </p>

      <div className="relative mt-3 h-28 w-28">
        <svg
          viewBox="0 0 120 120"
          className="h-full w-full -rotate-90"
          aria-hidden="true"
          focusable="false"
        >
          <circle
            cx="60"
            cy="60"
            r={RADIUS}
            fill="none"
            stroke="var(--color-tb-gold)"
            strokeOpacity="0.3"
            strokeWidth="3"
          />
          <circle
            cx="60"
            cy="60"
            r={RADIUS}
            fill="none"
            stroke="var(--color-tb-maroon)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            className="transition-[stroke-dashoffset] duration-[400ms] ease-linear"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-2xl font-medium text-tb-maroon tabular-nums">
            {formatClock(remaining)}
          </span>
        </div>
      </div>

      <div
        role="group"
        aria-label="Steep duration presets"
        className="mt-3 flex flex-wrap justify-center gap-2"
      >
        {PRESETS.map((preset) => {
          const active = totalSeconds === preset.seconds;
          return (
            <button
              key={preset.seconds}
              type="button"
              aria-pressed={active}
              onClick={() => selectPreset(preset.seconds)}
              className={[
                "rounded-full border px-3 py-1 text-micro tabular-nums transition-[background-color,color,border-color] duration-[160ms] ease-tb",
                active
                  ? "border-tb-maroon bg-tb-maroon text-tb-paper"
                  : "border-tb-gold/60 bg-transparent text-tb-ink/80 hover:border-tb-maroon hover:text-tb-maroon",
              ].join(" ")}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={toggleRun}
          className="tb-cta rounded-[2px] px-5 py-2 font-body text-fine font-medium"
        >
          {remaining === 0 ? "Restart" : running ? "Pause" : "Start"}
        </button>

        <button
          type="button"
          onClick={reset}
          className="rounded-[2px] border border-tb-gold px-4 py-2 font-body text-fine text-tb-ink transition-[border-color,color] duration-[160ms] ease-tb hover:border-tb-maroon hover:text-tb-maroon"
        >
          Reset
        </button>

        <button
          type="button"
          aria-pressed={!muted}
          onClick={() => setMuted((v) => !v)}
          className="rounded-[2px] border border-tb-gold/50 px-3 py-2 font-body text-micro smallcaps tracking-[0.12em] text-tb-ink/75 transition-[border-color,color] duration-[160ms] ease-tb hover:border-tb-maroon hover:text-tb-maroon"
        >
          {muted ? "Muted" : "Chime on"}
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}
