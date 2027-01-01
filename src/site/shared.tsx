import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Plus, X } from "lucide-react";
import { byId, photoURL } from "./routes";
import { services, studies } from "./data";

type LinkProps = { id: string; className?: string; children?: ReactNode };
export function PageLink({ id, children, className }: LinkProps) {
  const page = byId[id];
  return (
    <Link to={page.path} className={className}>
      {children ?? page.name}
    </Link>
  );
}
export function ContactLink({
  id,
  children = "Get in touch",
  className = "btn",
}: LinkProps) {
  const topic = ["home", "missing", "contact"].includes(id)
    ? ""
    : "?for=" + encodeURIComponent(id);
  return (
    <Link to={"/contact" + topic} className={className}>
      {children}
    </Link>
  );
}
export function External({
  href,
  children,
  className = "quiet",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
export function Photo({
  id,
  alt = "",
  eager = false,
}: {
  id: string;
  alt?: string;
  eager?: boolean;
}) {
  return (
    <img
      loading={eager ? "eager" : "lazy"}
      alt={alt}
      width={762}
      height={506}
      src={photoURL(id)}
    />
  );
}
export function Wordmark() {
  return (
    <Link className="word" to="/" aria-label="Riddoff Technologies home">
      <img src="/brand/riddoff.jpeg" alt="Riddoff Technologies" />
    </Link>
  );
}
// These files contain the complete wordmark, including the product name.
const wordmarks: Record<string, string> = {
  rabos: "rabos-original.webp",
  ice: "ice.svg",
  mvbyond: "mvbyond.webp",
};

export function Mark({ id }: { id: string }) {
  if (id === "tower") return null;
  const name = byId[id].name;
  if (wordmarks[id]) {
    return (
      <span className={"lock " + id}>
        <img src={"/brand/" + wordmarks[id]} alt={name} />
      </span>
    );
  }
  return (
    <span className={"lock " + id}>
      <img src={"/brand/" + id + (id === "fouru" ? ".png" : ".svg")} alt="" />
      {name}
    </span>
  );
}
export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow">{children}</div>;
}
export function Modal({
  children,
  className,
  title,
  onClose,
}: {
  children: ReactNode;
  className: string;
  title: string;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const trigger = document.activeElement;
    dialog.showModal();
    document.body.classList.add("modal");
    return () => {
      dialog.close();
      document.body.classList.remove("modal");
      if (trigger instanceof HTMLElement && trigger.isConnected)
        trigger.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      aria-label={title}
      ref={ref}
      className={className}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { top, bottom, left, right } =
          event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < left ||
          event.clientX > right ||
          event.clientY < top ||
          event.clientY > bottom
        )
          onClose();
      }}
    >
      <button
        type="button"
        className="circle x"
        aria-label="Close"
        onClick={onClose}
      >
        <X size={20} aria-hidden />
      </button>
      {children}
    </dialog>
  );
}
type Heading = {
  label: ReactNode;
  title: ReactNode;
  description?: string;
  actions?: ReactNode;
};
export function Intro({ label, title, description, actions }: Heading) {
  return (
    <section className="frame intro">
      <Eyebrow>{label}</Eyebrow>
      <h1>{title}</h1>
      {description && <p className="lead">{description}</p>}
      {actions && <div className="actions">{actions}</div>}
    </section>
  );
}
export function SplitHead({
  label,
  title,
  description,
  actions,
  photo,
  badge,
}: Heading & { photo: string; badge?: ReactNode }) {
  return (
    <section className="frame split-head">
      <div>
        <Eyebrow>{label}</Eyebrow>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
        {actions && <div className="actions">{actions}</div>}
      </div>
      <figure className="poster">
        <Photo id={photo} eager />
        {badge}
      </figure>
    </section>
  );
}
export function SectionTitle({
  label,
  title,
  to,
  action,
}: Pick<Heading, "label" | "title"> & { to?: string; action?: string }) {
  return (
    <div className="section-title reveal">
      <div>
        <Eyebrow>{label}</Eyebrow>
        <h2>{title}</h2>
      </div>
      {to && (
        <PageLink id={to} className="btn outline">
          {action}
        </PageLink>
      )}
    </div>
  );
}
export function Editorial({
  label,
  title,
  description,
  action,
  id,
}: Heading & { id?: string; action?: ReactNode }) {
  return (
    <section className="frame part editorial reveal" id={id}>
      <Eyebrow>{label}</Eyebrow>
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
        {action}
      </div>
    </section>
  );
}
export function Related({
  ids,
  label = "Explore next",
}: {
  ids: string[];
  label?: string;
}) {
  return (
    <section className="frame part related reveal">
      <Eyebrow>{label}</Eyebrow>
      <div>
        {ids.map((id) => (
          <PageLink key={id} id={id} className="row">
            {byId[id].name}
            <span>{byId[id].group}</span>
          </PageLink>
        ))}
      </div>
    </section>
  );
}
export function ProjectGrid({ ids }: { ids: string[] }) {
  return (
    <div className="portgrid">
      {ids.map((id) => {
        const study = studies.find((s) => s.id === id)!;
        return (
          <PageLink key={id} id={id} className="portfolio reveal">
            <figure className="poster">
              <Photo id={id} />
              <Mark id={id} />
            </figure>
            <div className="cardlabel">
              <h3>{study.name}</h3>
              <span>{study.category}</span>
            </div>
          </PageLink>
        );
      })}
    </div>
  );
}
export function ServicesList() {
  return (
    <div className="servicelist">
      {services.map((service, i) => (
        <details key={service.id} {...{ name: "services" }} open={!i}>
          <summary>
            {service.name}
            <Plus aria-hidden size={26} />
          </summary>
          <div className="serviceinfo">
            <Photo id={service.id} />
            <div>
              <p>{service.desc}</p>
              <PageLink id={service.id} className="quiet">
                View service
              </PageLink>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
export function Accordion({ items }: { items: string[][] }) {
  return (
    <div className="frame part accord">
      {items.map(([title, desc, ...ids], i) => (
        <details key={title} {...{ name: "topics" }} open={!i}>
          <summary>
            {title}
            <Plus aria-hidden size={25} />
          </summary>
          <p>{desc}</p>
          {ids.length > 0 && (
            <div className="actions">
              {ids.map((id) => (
                <PageLink key={id} id={id} className="quiet" />
              ))}
            </div>
          )}
        </details>
      ))}
    </div>
  );
}
type Example = { name: string; steps: string[][]; example?: string };
export function Steps({
  item,
  title = item.example,
}: {
  item: Example;
  title?: string;
}) {
  const [index, setIndex] = useState(0);
  const [label, description, value] = item.steps[index];
  return (
    <section className="demoband" id="how-it-works">
      <div className="frame part">
        <div className="demohead reveal">
          <Eyebrow>Interactive example</Eyebrow>
          <h2>{title}</h2>
        </div>
        <div className="demo">
          <div className="steps" role="group" aria-label="Example stages">
            {item.steps.map(([stage, detail], i) => (
              <button
                key={stage}
                type="button"
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
              >
                <b>{stage}</b>
                <span>{detail}</span>
              </button>
            ))}
          </div>
          <div className="stepout" aria-live="polite">
            <div key={index}>
              <Eyebrow>
                {item.name} / {label}
              </Eyebrow>
              <strong>{value}</strong>
              <p>{description}</p>
            </div>
            <div className="stepfoot">
              <small>Illustrative data</small>
              <button
                type="button"
                className="btn small white"
                onClick={() => setIndex((index + 1) % item.steps.length)}
              >
                {index === item.steps.length - 1 ? "Start again" : "Next stage"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
