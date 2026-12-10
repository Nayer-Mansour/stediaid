import { setAudioModeAsync, useAudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { useCallback, useEffect, useRef, useState } from 'react';

import { beatIntervalMs, delayUntilBeat } from '@/lib/metronome-timing';

const clickSound = require('@/assets/sounds/metronome-click.wav');

type MetronomeOptions = {
  beatsPerMinute: number;
  /** Play a click on each beat. */
  sound: boolean;
  /** Give a short vibration on each beat. */
  vibration: boolean;
  /** Called on every beat, e.g. to animate the visual pulse. */
  onBeat?: () => void;
};

/**
 * A metronome as a reusable hook. It owns the timer, the click sound and the
 * vibration; the screen only decides what it looks like.
 */
export function useMetronome({ beatsPerMinute, sound, vibration, onBeat }: MetronomeOptions) {
  const [isRunning, setIsRunning] = useState(false);
  const player = useAudioPlayer(clickSound);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // The running loop reads the latest settings from this ref, so toggling
  // sound or vibration takes effect on the next beat without a restart.
  const settingsRef = useRef({ sound, vibration, onBeat });
  useEffect(() => {
    settingsRef.current = { sound, vibration, onBeat };
  }, [sound, vibration, onBeat]);

  // Play the click even when the phone's silent switch is on: in an
  // emergency, the user may not have thought to turn it off.
  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
  }, []);

  // Rewind the click as soon as it finishes, so it is ready at position 0
  // before the next beat. Rewinding *at* the beat instead (seek, then play)
  // made the sound late and out of step with the pulse, because seeking is
  // asynchronous: play() ran before the rewind had finished.
  useEffect(() => {
    const subscription = player.addListener('playbackStatusUpdate', (status) => {
      if (status.didJustFinish) {
        void player.seekTo(0);
      }
    });
    return () => subscription.remove();
  }, [player]);

  const stop = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsRunning(false);
  }, []);

  const start = useCallback(() => {
    if (timeoutRef.current !== null) {
      return; // already running
    }

    const intervalMs = beatIntervalMs(beatsPerMinute);
    const startTime = Date.now();
    let beatIndex = 0;

    const tick = () => {
      const settings = settingsRef.current;
      if (settings.sound && player.isLoaded) {
        player.play();
      }
      if (settings.vibration) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
      }
      settings.onBeat?.();

      beatIndex += 1;
      const delay = delayUntilBeat(startTime, beatIndex, intervalMs, Date.now());
      timeoutRef.current = setTimeout(tick, delay);
    };

    setIsRunning(true);
    tick();
  }, [beatsPerMinute, player]);

  // Stop the timer if the screen is closed while the metronome is running.
  useEffect(() => stop, [stop]);

  return { isRunning, start, stop };
}
