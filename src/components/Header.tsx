import { useEffect, useState, useRef } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import { menu } from "../data";
export const Header = () => {
  const [dark, setDark] = useState(
    document.documentElement.classList.contains("dark"),
  );
  const [open, set] = useState(false),
    [active, mark] = useState("Home");
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const chapters = menu.map((id) => document.getElementById(id)!);
    const update = () =>
      mark(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2
          ? "Portfolio"
          : chapters
              .filter(
                (el) => el.getBoundingClientRect().top < innerHeight * 0.36,
              )
              .pop()?.id || "Home",
      );
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          set(false);
          trigger.current?.focus();
        }
      }}
    >
      <div className="wrap flex items-center justify-between">
        <a href="#Home" className="brand" onClick={() => set(false)}>
          <img
            src={import.meta.env.BASE_URL + "logo.svg"}
            width="38"
            height="38"
            alt=""
          />
          Ajmain Ahnaf
        </a>
        <nav id="links" className={open ? "open" : ""}>
          {menu.map((n) => (
            <a
              href={"#" + n}
              key={n}
              aria-current={active === n ? "location" : undefined}
              onClick={() => set(false)}
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="flex gap-2">
          <button
            className="round"
            aria-label={dark ? "Use light mode" : "Use dark mode"}
            onClick={() => {
              document.documentElement.classList.toggle("dark", !dark);
              setDark(!dark);
              try {
                localStorage.ahnafTheme = dark ? "light" : "dark";
              } catch {}
            }}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <button
            ref={trigger}
            className="round menu"
            aria-expanded={open}
            aria-controls="links"
            aria-label="Navigation"
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
};
