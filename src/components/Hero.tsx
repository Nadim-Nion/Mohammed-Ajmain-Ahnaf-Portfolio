import { useEffect, useRef } from "react";
import { ArrowDownRight, MapPin } from "lucide-react";
import portrait from "../assets/ahnaf.webp";
export const Hero = () => {
  const art = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ring = art.current!;
    let alive = true;
    let stop = () => {};
    if (matchMedia("(prefers-reduced-motion:no-preference)").matches)
      import("gsap").then(({ gsap }) => {
        if (!alive) return;
        const ctx = gsap.context(() => {
          gsap.from(".orbit", {
            rotation: -40,
            duration: 1.6,
            ease: "power3.out",
          });
        }, ring);
        stop = () => ctx.revert();
      });
    return () => {
      alive = false;
      stop();
    };
  }, []);
  return (
    <section id="Home" className="wrap hero">
      <div>
        <div className="kicker">
          <MapPin size={16} />
          Dhaka, Bangladesh
        </div>
        <h1>
          Mohammed
          <br />
          Ajmain <i>Ahnaf</i>
        </h1>
        <p>
          I’m a science student in Dhaka. Outside the classroom, I’m involved in
          community work with Aloron, a student-led initiative in Bangladesh.
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <a className="cta" href="#Community">
            Community work <ArrowDownRight />
          </a>
          <a
            className="underline underline-offset-8 font-bold"
            href="#Education"
          >
            Education
          </a>
        </div>
      </div>
      <div className="art" ref={art}>
        <div className="orbit" aria-hidden="true">
          <b />
        </div>
        <img
          src={portrait}
          width="310"
          height="390"
          fetchPriority="high"
          alt="Mohammed Ajmain Ahnaf"
        />
        <span aria-hidden="true">✳</span>
      </div>
    </section>
  );
};
