import { useEffect, useRef, useState } from "react";
import {
  Headphones,
  Pause,
  Play,
  SkipBack,
  SkipForward,
} from "lucide-react";
import playlist from "../data/playlist.js";

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
};

const getPlaybackErrorMessage = (error) =>
  error instanceof DOMException && error.name === "NotAllowedError"
    ? "Playback was blocked. Press play to try again."
    : "This MP3 could not be played. Check that the file is valid.";

export default function MusicSection() {
  const [activeSongIndex, setActiveSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackError, setPlaybackError] = useState("");
  const audioRef = useRef(null);
  const shouldAutoplayRef = useRef(false);
  const activeSong = playlist[activeSongIndex];

  const playAudio = (audio) => {
    setPlaybackError("");
    audio.play().catch((error) => {
      setIsPlaying(false);
      setPlaybackError(getPlaybackErrorMessage(error));
    });
  };

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      playAudio(audio);
    } else {
      audio.pause();
    }
  };

  const selectSong = (index) => {
    const audio = audioRef.current;
    if (index === activeSongIndex) {
      if (audio?.paused) playAudio(audio);
      return;
    }

    audio?.pause();
    if (audio) audio.currentTime = 0;
    shouldAutoplayRef.current = true;
    setActiveSongIndex(index);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setPlaybackError("");
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !shouldAutoplayRef.current) return undefined;

    const startPlayback = () => {
      shouldAutoplayRef.current = false;
      audio.play().catch((error) => {
        setIsPlaying(false);
        setPlaybackError(getPlaybackErrorMessage(error));
      });
    };

    if (audio.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
      startPlayback();
      return undefined;
    }

    audio.addEventListener("canplay", startPlayback, { once: true });
    return () => audio.removeEventListener("canplay", startPlayback);
  }, [activeSong.src]);

  return (
    <section
      id="entertainment"
      className="reveal-on-scroll relative z-10 mx-auto max-w-6xl px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-lime-300">
          Off the clock
        </p>
        <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Songs on repeat
        </h2>
        <p className="mt-4 leading-7 text-white/60">
          A few favorites for the soundtrack to my day. Choose a track and
          listen right here.
        </p>
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)]">
        <article className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <audio
            ref={audioRef}
            src={activeSong.src}
            preload="metadata"
            className="hidden"
            onLoadedMetadata={(event) => {
              const { duration: audioDuration } = event.currentTarget;
              setDuration(Number.isFinite(audioDuration) ? audioDuration : 0);
            }}
            onTimeUpdate={(event) =>
              setCurrentTime(event.currentTarget.currentTime)
            }
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => {
              setCurrentTime(0);
              selectSong((activeSongIndex + 1) % playlist.length);
            }}
            onError={() => {
              setIsPlaying(false);
              setPlaybackError(
                "This MP3 could not be loaded. Check its file in public/music.",
              );
            }}
          />
          <div className="grid items-center gap-7 sm:grid-cols-[minmax(12rem,0.85fr)_1.15fr]">
            <div
              aria-hidden="true"
              className="relative aspect-square overflow-hidden rounded-2xl border border-lime-300/20 bg-[#101510]"
            >
              <img
                src={activeSong.coverSrc}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-medium text-lime-300">Now selected</p>
              <h3
                aria-live="polite"
                className="mt-3 break-words text-2xl font-semibold leading-tight sm:text-3xl"
              >
                {activeSong.title}
              </h3>
              <p className="mt-3 text-sm text-white/45">
                Track {String(activeSongIndex + 1).padStart(2, "0")} of{" "}
                {String(playlist.length).padStart(2, "0")}
              </p>

              <button
                type="button"
                onClick={togglePlayback}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-lime-400 px-5 py-3 font-medium text-black transition hover:bg-lime-300"
              >
                {isPlaying ? (
                  <Pause size={17} fill="currentColor" aria-hidden="true" />
                ) : (
                  <Play size={17} fill="currentColor" aria-hidden="true" />
                )}
                {isPlaying ? "Pause song" : "Play song"}
              </button>
              {playbackError && (
                <p className="mt-3 text-sm text-rose-300" role="alert">
                  {playbackError}
                </p>
              )}
            </div>
          </div>

          <div className="mt-8">
            <input
              type="range"
              aria-label="Song progress"
              min="0"
              max={Math.max(duration, 1)}
              value={Math.min(currentTime, duration)}
              disabled={!duration}
              onChange={(event) => {
                const nextTime = Number(event.currentTarget.value);
                if (audioRef.current) audioRef.current.currentTime = nextTime;
                setCurrentTime(nextTime);
              }}
              className="w-full cursor-pointer accent-lime-400 disabled:cursor-not-allowed"
            />
            <div className="flex justify-between text-xs text-white/40">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-5 border-t border-white/10 pt-6">
            <button
              type="button"
              aria-label="Select previous song"
              onClick={() =>
                selectSong(
                  (activeSongIndex - 1 + playlist.length) % playlist.length,
                )
              }
              className="rounded-full p-3 text-white/60 transition hover:bg-white/5 hover:text-lime-300"
            >
              <SkipBack size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={`${isPlaying ? "Pause" : "Play"} ${activeSong.title}`}
              className="grid h-12 w-12 place-items-center rounded-full bg-lime-400 text-black transition hover:scale-105 hover:bg-lime-300"
            >
              {isPlaying ? (
                <Pause size={20} fill="currentColor" aria-hidden="true" />
              ) : (
                <Play size={20} fill="currentColor" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              aria-label="Select next song"
              onClick={() =>
                selectSong((activeSongIndex + 1) % playlist.length)
              }
              className="rounded-full p-3 text-white/60 transition hover:bg-white/5 hover:text-lime-300"
            >
              <SkipForward size={20} aria-hidden="true" />
            </button>
          </div>
        </article>

        <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-lime-300">
                The playlist
              </p>
              <h3 className="mt-1 text-lg font-semibold">Up next</h3>
            </div>
            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/55">
              {playlist.length} tracks
            </span>
          </div>

          <ol
            aria-label="Favorite songs"
            className="max-h-[26rem] space-y-1 overflow-y-auto pr-1"
          >
            {playlist.map((song, index) => (
              <li key={song.title}>
                <button
                  type="button"
                  aria-pressed={activeSongIndex === index}
                  onClick={() => selectSong(index)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
                    activeSongIndex === index
                      ? "bg-lime-400/10 text-lime-200"
                      : "text-white/65 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span className="relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full border border-white/10 bg-white/[0.04]">
                    <img
                      src={song.coverSrc}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    {activeSongIndex === index && (
                      <span className="absolute inset-0 grid place-items-center bg-black/45 text-white">
                        <Headphones size={16} aria-hidden="true" />
                      </span>
                    )}
                  </span>
                  <span className="min-w-0 flex-1 text-sm leading-5">
                    {song.title}
                  </span>
                  <span className="shrink-0 font-mono text-xs text-white/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  );
}
