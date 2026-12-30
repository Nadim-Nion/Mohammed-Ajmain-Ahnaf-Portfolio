import { useRef } from "react";
import { Play, X } from "lucide-react";
import type { Clip } from "../types";
export const EventVideo = ({ clip }: { clip: Clip }) => {
  const modal = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const watch = () => {
    const player = video.current!;
    document.querySelectorAll("video").forEach((other) => other.pause());
    modal.current?.showModal();
    if (!player.hasAttribute("src")) player.src = clip.src;
    player.currentTime = 0;
    void player.play().catch(() => {
      /* Native controls remain available. */
    });
  };
  return (
    <>
      <button
        type="button"
        className="watch"
        onClick={watch}
        aria-haspopup="dialog"
        aria-label={"Watch video: " + clip.title}
      >
        <img src={clip.poster} loading="lazy" alt="" width="40" height="48" />
        <span>
          Watch video
          <small>
            {clip.location} · {clip.duration}
          </small>
        </span>
        <Play aria-hidden fill="currentColor" />
      </button>
      <dialog
        className="clip"
        ref={modal}
        aria-label={clip.title}
        onClose={() => video.current?.pause()}
        onCancel={() => video.current?.pause()}
      >
        <div className="flex items-center justify-between gap-3">
          <strong>{clip.title}</strong>
          <button
            type="button"
            className="round"
            aria-label="Close video"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </div>
        <video
          ref={video}
          aria-label={clip.title}
          controls
          playsInline
          preload="none"
        />
        <div>{clip.location}</div>
      </dialog>
    </>
  );
};
