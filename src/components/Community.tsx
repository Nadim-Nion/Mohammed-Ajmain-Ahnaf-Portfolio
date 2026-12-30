import { ArrowUpRight, TreePine, Recycle, ShoppingBag } from "lucide-react";
import { page, photos } from "../data";
export const Community = () => (
  <section id="Community">
    <div className="wrap feature blockspace">
      <figure>
        <img
          loading="lazy"
          src={photos[0][0]}
          alt={photos[0][1]}
          width="451"
          height="590"
        />
        <figcaption>Aloron volunteers · 5 March 2026</figcaption>
      </figure>
      <div>
        <div className="kicker">02 / Community work</div>
        <h2>
          Aloron <i lang="bn">আলোড়ন</i>
        </h2>
        <p>
          Aloron brings students together around three practical environmental
          goals.
        </p>
        <ul>
          <li>
            <TreePine />
            Planting trees
          </li>
          <li>
            <ShoppingBag />
            Reducing plastic and polythene bag use
          </li>
          <li>
            <Recycle />
            Managing household waste
          </li>
        </ul>
        <h3>Community service</h3>
        <p>
          Alongside environmental projects, our student community supports
          families through clothing drives, flood relief and Ramadan meals.
        </p>
        <a href={page} target="_blank" rel="noreferrer" className="cta">
          Visit Aloron on Facebook <ArrowUpRight />
        </a>
      </div>
    </div>
  </section>
);
