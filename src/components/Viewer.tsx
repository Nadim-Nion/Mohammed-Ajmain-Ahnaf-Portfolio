import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ViewerProps } from "../types";
const Viewer = ({ index, set, photos }: ViewerProps) => {
  const dialog = useRef<HTMLDialogElement>(null),
    reduce = useReducedMotion();
  const step = (n: number) => set((index + n + photos.length) % photos.length);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-label="Aloron photographs"
      onCancel={() => set(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <div className="flex items-center justify-between">
        <span>
          Aloron / {index + 1} of {photos.length}
        </span>
        <button className="round" aria-label="Close" onClick={() => set(null)}>
          <X />
        </button>
      </div>
      <motion.img
        key={index}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        src={photos[index][0]}
        alt={photos[index][1]}
      />
      <div className="flex items-center justify-between gap-3">
        <button
          className="round"
          aria-label="Previous"
          onClick={() => step(-1)}
        >
          <ChevronLeft />
        </button>
        <span aria-live="polite">{photos[index][1]}</span>
        <button className="round" aria-label="Next" onClick={() => step(1)}>
          <ChevronRight />
        </button>
      </div>
    </dialog>
  );
};
export default Viewer;
