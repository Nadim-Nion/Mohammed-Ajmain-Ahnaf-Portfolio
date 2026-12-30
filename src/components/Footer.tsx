import { ArrowUp, ArrowUpRight } from "lucide-react";
import { menu, page } from "../data";
export const Footer = () => (
  <footer>
    <div className="wrap">
      <div className="foot-top">
        <div>
          <a className="brand" href="#Home">
            <img src={import.meta.env.BASE_URL + "logo.svg"} alt="" />
            Mohammed Ajmain Ahnaf
          </a>
          <p>Science student and community volunteer · Dhaka, Bangladesh</p>
        </div>
        <div className="foot-links">
          {menu.map((n) => (
            <a key={n} href={"#" + n}>
              {n}
            </a>
          ))}
        </div>
      </div>
      <div className="foot-base">
        <span>© {new Date().getFullYear()} Mohammed Ajmain Ahnaf</span>
        <a className="flex gap-2" href={page} target="_blank" rel="noreferrer">
          Aloron on Facebook <ArrowUpRight />
        </a>
        <a className="round" href="#Home" aria-label="Back to top">
          <ArrowUp />
        </a>
      </div>
    </div>
  </footer>
);
