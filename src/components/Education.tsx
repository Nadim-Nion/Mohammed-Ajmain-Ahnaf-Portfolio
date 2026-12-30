import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { education } from "../data";

type EntryProps = { entry: (typeof education)[number]; last: boolean };

const EducationEntry = ({ entry: [type, name, detail], last }: EntryProps) => {
  const row = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: row,
    offset: ["start 68%", "end 68%"],
  });
  const { scrollYProgress: arrival } = useScroll({
    target: row,
    offset: ["start 88%", "start 68%"],
  });
  const y = useTransform(arrival, [0, 1], [15, 0]);
  return (
    <article
      ref={row}
      className="relative pl-9 sm:pl-12"
      style={{
        borderTop: 0,
        paddingTop: 0,
        paddingBottom: last ? 0 : "clamp(2rem,4vw,4rem)",
      }}
    >
      {!last && (
        <span
          aria-hidden="true"
          className="absolute top-3 left-[9px] h-full w-[2px] bg-[var(--line)]"
        >
          <motion.span
            className="block h-full origin-top bg-[var(--red)]"
            style={{ scaleY: reduced ? 1 : scrollYProgress }}
          />
        </span>
      )}
      <span
        aria-hidden="true"
        className="absolute top-3 left-0 grid size-[20px] -translate-y-1/2 place-items-center rounded-full border-2 border-[var(--red)] bg-[var(--bg)]"
      >
        <motion.span
          className="size-[10px] rounded-full bg-[var(--red)]"
          style={{ scale: reduced ? 1 : arrival }}
        />
      </span>
      <motion.div style={{ y: reduced ? 0 : y }}>
        <strong>{type}</strong>
        <h3>{name}</h3>
        <p style={{ marginBottom: 0 }}>{detail}</p>
      </motion.div>
    </article>
  );
};

export const Education = () => (
  <section
    id="Education"
    className="wrap split blockspace"
    aria-labelledby="education-heading"
  >
    <div>
      <div className="kicker">01 / Academics</div>
      <h2 id="education-heading">Education</h2>
    </div>
    <div className="min-w-0">
      {education.map((entry, index) => (
        <EducationEntry
          key={entry[1]}
          entry={entry}
          last={index === education.length - 1}
        />
      ))}
    </div>
  </section>
);
