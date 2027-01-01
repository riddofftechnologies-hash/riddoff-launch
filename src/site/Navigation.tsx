import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu as MenuIcon, Search } from "lucide-react";
import { byId, pages, type SitePage } from "./routes";
import { ContactLink, Eyebrow, Modal, PageLink, Wordmark } from "./shared";

const primary = ["products", "services", "work", "industries", "company"];
const footGroups = [
  ["Products", "rabos", "ice", "control", "mvbyond"],
  ["Explore", "services", "work", "industries", "solutions", "platforms"],
  ["Company", "company", "jobs", "academy", "masterclass", "contact"],
];

export function Header({
  page,
  onOpen,
}: {
  page: SitePage;
  onOpen: () => void;
}) {
  const header = useRef<HTMLElement>(null);
  const progress = useRef<HTMLElement>(null);
  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const size = document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        size > 0 ? Math.max(0, Math.min(1, window.scrollY / size)) : 0;
      if (progress.current)
        progress.current.style.transform = "scaleX(" + ratio + ")";
      header.current?.classList.toggle("scrolled", window.scrollY > 24);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const resize = window.ResizeObserver ? new ResizeObserver(schedule) : null;
    resize?.observe(document.body);
    update();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resize?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [page]);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="top" ref={header}>
        <div className="frame">
          <Wordmark />
          <nav aria-label="Primary">
            {primary.map((id) => (
              <PageLink
                id={id}
                key={id}
                className={
                  page.path.split("/")[1] === byId[id].path.slice(1)
                    ? "active"
                    : undefined
                }
              >
                {id === "work" ? "Work" : undefined}
              </PageLink>
            ))}
          </nav>
          <div className="flex">
            <ContactLink id={page.id} className="btn dark small">
              Let’s talk
            </ContactLink>
            <button
              type="button"
              className="circle"
              onClick={onOpen}
              aria-label="Open menu"
              aria-haspopup="dialog"
            >
              <MenuIcon size={21} aria-hidden />
            </button>
          </div>
        </div>
        <i className="progress" aria-hidden ref={progress} />
      </header>
    </>
  );
}

export function Menu({
  onClose,
  searching = false,
}: {
  onClose: () => void;
  searching?: boolean;
}) {
  const [value, setValue] = useState("");
  const query = value.toLocaleLowerCase("en").trim();
  const results = pages.filter(
    (p) =>
      p.id !== "missing" &&
      [p.name, p.group, p.description, p.path]
        .join(" ")
        .toLocaleLowerCase("en")
        .includes(query),
  );
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (searching) search.current?.focus();
  }, [searching]);
  return (
    <Modal className="drawer menu" title="Explore Riddoff" onClose={onClose}>
      <Wordmark />
      <label className="search">
        <Search size={20} aria-hidden />
        <input
          type="search"
          ref={search}
          aria-label="Search the site"
          placeholder="Search the site"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </label>
      {query ? (
        <div aria-live="polite" className="results">
          <small>
            {results.length} {results.length === 1 ? "result" : "results"}
          </small>
          {results.map((p) => (
            <PageLink id={p.id} key={p.id} className="item">
              <span>
                {p.name}
                <small>{p.group}</small>
              </span>
              <ArrowUpRight size={18} aria-hidden />
            </PageLink>
          ))}
          {!results.length && (
            <p>
              Try a product, industry or service, or{" "}
              <PageLink id="contact" className="quiet">
                contact us
              </PageLink>
              .
            </p>
          )}
        </div>
      ) : (
        <>
          <nav aria-label="Explore" className="menulinks">
            {[...primary, "academy", "contact"].map((id) => (
              <PageLink key={id} id={id}>
                {id === "work" ? "Work" : undefined}
              </PageLink>
            ))}
          </nav>
          <div className="tabs">
            {["solutions", "platforms", "jobs", "masterclass", "engine"].map(
              (id) => (
                <PageLink id={id} key={id} />
              ),
            )}
          </div>
        </>
      )}
    </Modal>
  );
}

export function Footer({ page }: { page: SitePage }) {
  return (
    <footer>
      <div className="frame">
        {page.id !== "contact" && (
          <div className="invite">
            <h2>
              Let’s <em>talk.</em>
            </h2>
            <ContactLink id={page.id} className="btn white">
              Start a conversation
            </ContactLink>
          </div>
        )}
        <div className="footgrid">
          <div>
            <div className="footword">
              <Wordmark />
            </div>
            <a href="mailto:system@riddoff.com">system@riddoff.com</a>
          </div>
          {footGroups.map(([label, ...ids]) => (
            <div key={label}>
              <Eyebrow>{label}</Eyebrow>
              {ids.map((id) => (
                <PageLink key={id} id={id} />
              ))}
            </div>
          ))}
        </div>
        <div className="bottom">
          <small>© 2026 Riddoff Technologies Private Limited</small>
          <button
            type="button"
            onClick={() => {
              document.getElementById("main")?.focus({ preventScroll: true });
              window.scrollTo({ top: 0 });
            }}
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
