// The music of the career, wrapped: an original loop of ten bars, two for each of the five cards.
// It keeps the time: while it sounds, the cards follow its clock.

export const CARD_SECONDS = (60 / 76) * 8;
export const LOOP_SECONDS = CARD_SECONDS * 5;
const FILE = '/ask/wrapped.m4a';
// The file carries half a second of the loop before and after it, because AAC adds a gap at the ends
const PAD = 0.5;

let ctx: AudioContext | undefined;
let track: Promise<AudioBuffer | null> | undefined;
let playing: { stop: () => void } | undefined;
let muted = false;

// Call it inside a click or a key press: that is when browsers allow sound
export function readyMusic() {
  if (typeof AudioContext === 'undefined') return;
  ctx ??= new AudioContext();
  void ctx.resume();
  track ??= fetch(FILE)
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
    .then((data) => ctx!.decodeAudioData(data))
    .catch(() => {
      track = undefined; // The cards play on in silence, and the next time it tries again
      return null;
    });
}

// Starts where `from` says once the track has loaded. Only one plays at a time.
export function playMusic(from: () => number) {
  readyMusic();
  playing?.stop();
  const level = ctx?.createGain();
  let src: AudioBufferSourceNode | undefined;
  let begun = 0;
  let over = false;

  void track?.then((buffer) => {
    if (over || !buffer || !ctx || !level) return;
    const now = ctx.currentTime;
    const at = from() % LOOP_SECONDS;
    src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.loopStart = PAD;
    src.loopEnd = PAD + LOOP_SECONDS;
    level.gain.setValueAtTime(0, now);
    level.gain.linearRampToValueAtTime(muted ? 0 : 1, now + 0.06);
    src.connect(level).connect(ctx.destination);
    src.start(now, PAD + at);
    begun = now - at;
  });

  const self = {
    // Seconds into the loop, or null while there is no sound to follow
    position: () => (src && !over && ctx?.state === 'running' ? (ctx.currentTime - begun) % LOOP_SECONDS : null),
    mute(value: boolean) {
      muted = value;
      if (!value) void ctx?.resume();
      if (!ctx || !level || !src) return;
      level.gain.cancelScheduledValues(ctx.currentTime);
      level.gain.setTargetAtTime(value ? 0 : 1, ctx.currentTime, 0.04);
    },
    // Fades out instead of cutting, which would be heard as a click
    stop() {
      if (over) return;
      over = true;
      if (playing === self) playing = undefined;
      if (!src || !ctx || !level) return;
      level.gain.cancelScheduledValues(ctx.currentTime);
      level.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
      src.stop(ctx.currentTime + 0.4);
    },
  };
  playing = self;
  return self;
}

export const isMuted = () => muted;
