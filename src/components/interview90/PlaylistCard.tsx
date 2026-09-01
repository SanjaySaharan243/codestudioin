import { CheckSquare, Play, Square, Youtube } from "lucide-react";
import type { Playlist } from "@/data/interview90";

export function PlaylistCard({
  playlist,
  watched,
  onToggleWatched,
}: {
  playlist: Playlist;
  watched: boolean;
  onToggleWatched: () => void;
}) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-card/80 p-5 backdrop-blur transition-shadow hover:shadow-xl">
      <div className="mb-4 flex aspect-video items-center justify-center rounded-xl border border-border bg-gradient-to-br from-secondary to-card">
        <Youtube className="h-10 w-10 text-rose-500" aria-hidden />
      </div>

      <h3 className="font-display text-base font-bold text-foreground">{playlist.title}</h3>
      <p className="mt-1 text-xs text-muted-foreground">{playlist.creator}</p>

      <dl className="mt-3 space-y-1.5 text-xs">
        <div className="flex gap-2">
          <dt className="font-semibold text-foreground">Best for:</dt>
          <dd className="text-muted-foreground">{playlist.bestFor}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-semibold text-foreground">Level:</dt>
          <dd className="text-muted-foreground">{playlist.level}</dd>
        </div>
      </dl>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {playlist.patterns.map((p) => (
          <span key={p} className="rounded-full border border-border bg-secondary/70 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
            {p}
          </span>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-border bg-secondary/40 p-3">
        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Why this helps</p>
        <ul className="space-y-1 text-xs text-muted-foreground">
          {playlist.why.map((w) => (
            <li key={w}>— {w}</li>
          ))}
        </ul>
      </div>

      <div className="mt-auto flex items-center gap-2 pt-4">
        {playlist.url ? (
          <a
            href={playlist.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            <Play className="h-3.5 w-3.5" /> Watch Playlist
          </a>
        ) : (
          <span className="flex-1 rounded-xl border border-dashed border-border py-2 text-center text-xs text-muted-foreground">
            Playlist link being verified
          </span>
        )}
        <button
          onClick={onToggleWatched}
          aria-pressed={watched}
          className="inline-flex items-center gap-1.5 rounded-xl border border-border px-3 py-2 text-xs font-semibold text-foreground"
        >
          {watched ? <CheckSquare className="h-3.5 w-3.5 text-emerald-500" /> : <Square className="h-3.5 w-3.5" />}
          Watched
        </button>
      </div>
    </div>
  );
}

export default PlaylistCard;
