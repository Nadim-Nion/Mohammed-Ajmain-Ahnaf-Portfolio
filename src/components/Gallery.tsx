import { lazy, Suspense, useState } from "react";
import { events } from "../events";
import { page } from "../data";
import { EventCard } from "./EventCard";
import film from "../assets/community.mp4";
import cover from "../assets/events/42.jpg";
const Viewer = lazy(() => import("./Viewer"));
export const Gallery = () => {
  const [filter, select] = useState("All");
  const [current, setCurrent] = useState(events[0]);
  const [index, set] = useState<number | null>(null);
  const visible = events.filter(
    (e) => filter === "All" || filter === e.category,
  );
  return (
    <section id="Portfolio" className="wrap blockspace">
      <div id="Gallery" className="kicker">
        03 / Portfolio
      </div>
      <h2>
        Community <i>events</i>
      </h2>
      <div className="filters" role="group" aria-label="Filter events">
        {["All", "Relief", "Environment", "Meals"].map((f) => (
          <button key={f} aria-pressed={filter === f} onClick={() => select(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="projects">
        {visible.map((item) => (
          <EventCard
            key={item.title}
            item={item}
            open={() => {
              setCurrent(item);
              set(0);
            }}
          />
        ))}
      </div>
      <div className="film">
        <div>
          <div className="kicker">Photo slideshow · 21 seconds</div>
          <h3>Seven events in pictures</h3>
          <p>
            A silent slideshow made from photographs shared by{" "}
            <a
              className="underline"
              href={page}
              target="_blank"
              rel="noreferrer"
            >
              Aloron on Facebook
            </a>
            .
          </p>
        </div>
        <video
          controls
          playsInline
          preload="none"
          poster={cover}
          src={film}
          aria-label="Silent slideshow of the seven events described above"
        />
      </div>
      {index !== null && (
        <Suspense fallback={<span role="status">Opening photographs…</span>}>
          <Viewer photos={current.images} index={index} set={set} />
        </Suspense>
      )}
    </section>
  );
};
