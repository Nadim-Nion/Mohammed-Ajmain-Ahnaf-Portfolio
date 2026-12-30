import { EventVideo } from "./EventVideo";
import { Images } from "lucide-react";
import type { EventProps } from "../types";
export const EventCard = ({ item, open }: EventProps) => (
  <article className="project">
    <button onClick={open} aria-label={"Open photos for " + item.title}>
      <span className="pair">
        {item.images.slice(0, 2).map(([src, alt]) => (
          <img loading="lazy" key={src} src={src} alt={alt} />
        ))}
      </span>
      <span className="project-meta">
        {item.category}
        <span>
          <Images />
          {item.images.length} photos
        </span>
      </span>
    </button>
    <h3>{item.title}</h3>
    <p>{item.copy}</p>
    {item.clip && <EventVideo clip={item.clip} />}
  </article>
);
