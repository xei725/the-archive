export const ARCHIVE_AUDIO_CHANNELS = {
  ambience: null,
  interface: null,
  radio: null,
} as const;

export type ArchiveSoundCue = "boot" | "select" | "query" | "warning";

export function emitArchiveSoundCue(cue: ArchiveSoundCue) {
  window.dispatchEvent(new CustomEvent("archive:sound-cue", { detail: { cue } }));
}
