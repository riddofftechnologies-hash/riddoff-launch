import { useEffect, useRef, useState } from "react";
import { challenges, sectors, services, studies } from "./data";
import { byId } from "./routes";
import {
  Accordion,
  ContactLink,
  Editorial,
  Eyebrow,
  Intro,
  Mark,
  PageLink,
  Photo,
  ProjectGrid,
  Related,
  SectionTitle,
  ServicesList,
  SplitHead,
  Steps,
} from "./shared";

export function Services() {
  return (
    <>
      <Intro
        label="Services"
        title={
          <>
            Built around <em>your team.</em>
          </>
        }
        description="Choose where you need help, from a single approval to an entire software platform."
      />
      <section className="frame part" aria-label="Services">
        <ServicesList />
      </section>
      <Related ids={["platforms", "work", "solutions"]} />
    </>
  );
}
export function Service({ id }: { id: string }) {
  const s = services.find((row) => row.id === id)!;
  return (
    <>
      <SplitHead
        label={
          <>
            <PageLink id="services" /> / {s.name}
          </>
        }
        title={s.line}
        description={s.desc}
        photo={id}
        actions={<ContactLink id={id}>Discuss a brief</ContactLink>}
      />
      <section className="frame part">
        <SectionTitle
          label="Sample engagement"
          title={
            <>
              What to <em>expect.</em>
            </>
          }
        />
        <div className="infolist">
          {[
            ["The brief", s.challenge],
            ["What we deliver", s.deliverable],
            ["How we check it", s.validation],
          ].map(([title, body]) => (
            <article key={title} className="reveal">
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
      <Related ids={[s.related, "services", "work"]} />
    </>
  );
}
export function Projects() {
  return (
    <>
      <Intro
        label="Project index"
        title={
          <>
            Selected <em>work.</em>
          </>
        }
        description="Explore the design decisions behind an admissions system, a café menu and a simulated emergency handover, alongside two early concepts."
      />
      <section className="frame part" aria-label="Project studies">
        <ProjectGrid ids={studies.map((s) => s.id)} />
      </section>
      <Related ids={["services", "company"]} />
    </>
  );
}
export function Study({ id }: { id: string }) {
  const index = studies.findIndex((row) => row.id === id);
  const s = studies[index];
  const type = ["tower", "fouru"].includes(id)
    ? "Concept"
    : id === "etrp"
      ? "Simulation"
      : "Project study";
  return (
    <>
      <SplitHead
        label={
          <>
            <PageLink id="work">Work</PageLink> / {type}
          </>
        }
        title={s.name}
        description={s.desc}
        photo={id}
        badge={<Mark id={id} />}
        actions={
          <a href="#brief" className="quiet">
            Explore the project
          </a>
        }
      />
      <Editorial
        id="brief"
        label="The brief"
        title={s.line}
        description={s.challenge}
      />
      <Steps item={s} title={s.category} />
      <Editorial
        label="Design approach"
        title={
          <>
            How it fits <em>together.</em>
          </>
        }
        description={s.approach}
        action={
          <ContactLink id={id} className="quiet">
            Discuss a similar project
          </ContactLink>
        }
      />
      <Related
        ids={[
          id === "tower" ? "spatial" : "software",
          studies[(index + 1) % studies.length].id,
          "work",
        ]}
      />
    </>
  );
}
export function Industries() {
  return (
    <>
      <Intro
        label="Industries"
        title={
          <>
            Your world, <em>in detail.</em>
          </>
        }
        description="Start with a question from your industry. See the decisions involved and the products that could support them."
      />
      <div className="frame part sectors">
        {sectors.map((s) => (
          <PageLink key={s.id} id={s.id} className="sectorrow reveal">
            <Photo id={s.id} />
            <h3>{s.name}</h3>
            <p>{s.line}</p>
          </PageLink>
        ))}
      </div>
    </>
  );
}
export function Sector({ id }: { id: string }) {
  const s = sectors.find((row) => row.id === id)!;
  return (
    <>
      <SplitHead
        label={
          <>
            <PageLink id="industries" /> / {s.name}
          </>
        }
        title={s.line}
        description={s.challenge}
        photo={id}
        actions={<ContactLink id={id}>Talk to our team</ContactLink>}
      />
      <Editorial
        label="A possible workflow"
        title={s.name}
        description={s.desc}
        action={
          <PageLink id={s.related[0]} className="quiet">
            Explore {byId[s.related[0]].name}
          </PageLink>
        }
      />
      <Related ids={s.related} label="Relevant products and services" />
    </>
  );
}
const capabilities = [
  [
    "Automation",
    "A repeatable workflow can route a request, track its owner and flag exceptions.",
    "automation",
    "task",
  ],
  [
    "AI systems",
    "Use an authorised tool to find information and prepare a suggested next step for review.",
    "ice",
    "control",
  ],
  [
    "Analytics",
    "Connect a margin figure to the order and cost entries behind it.",
    "reports",
    "data",
  ],
  [
    "Infrastructure",
    "Connect services, isolate environments and rehearse recovery when a dependency goes offline.",
    "cloud",
    "software",
  ],
];
export function Platforms() {
  return (
    <>
      <Intro
        label="Technology"
        title={
          <>
            Under the <em>surface.</em>
          </>
        }
        description="Four capabilities support the products and systems we build. Explore how each one fits a project."
      />
      <Accordion items={capabilities} />
      <Related ids={["engine", "services"]} />
    </>
  );
}
export function Solutions() {
  return (
    <>
      <Intro
        label="Solutions"
        title={
          <>
            Where does work <em>slow down?</em>
          </>
        }
        description="Pick the problem closest to yours to find a starting point."
      />
      <Accordion items={challenges} />
      <Related ids={["services", "industries"]} />
    </>
  );
}
export function Company() {
  return (
    <>
      <SplitHead
        label="Riddoff Technologies"
        title={
          <>
            The team behind the <em>work.</em>
          </>
        }
        description="Riddoff Technologies is an India-based software company founded by Razal Rahman. We build our own products and work with businesses on custom software."
        photo="studio"
        actions={
          <>
            <ContactLink id="company">Work with us</ContactLink>
            <PageLink id="jobs" className="quiet" />
          </>
        }
      />
      <Editorial
        label="Our approach"
        title={
          <>
            Follow one job <em>through.</em>
          </>
        }
        description="An order starts as a conversation. By the time it reaches delivery, it has passed through sales, purchasing, a warehouse and accounts. We start by watching where people have to stop and ask for context. That is where the design work begins."
        action={
          <PageLink id="sales" className="quiet">
            Follow a showroom order
          </PageLink>
        }
      />
      <Related ids={["products", "work", "academy", "jobs"]} />
    </>
  );
}
export function Jobs() {
  return (
    <>
      <SplitHead
        label="Careers"
        title={
          <>
            Show us what you’ve <em>built.</em>
          </>
        }
        description="Interested in engineering, product design or implementation? Introduce yourself with a project, your role and a decision you would make differently today."
        photo="studypro"
        actions={
          <>
            <ContactLink id="jobs">Introduce yourself</ContactLink>
            <PageLink id="academy" className="quiet">
              View courses
            </PageLink>
          </>
        }
      />
      <Editorial
        label="Open introductions"
        title={
          <>
            Share a <em>work sample.</em>
          </>
        }
        description="A project link, a short write-up or a design walkthrough is enough. Remove confidential information before sharing. This is a general introduction for future opportunities."
      />
      <Related ids={["company", "work"]} />
    </>
  );
}
export function ResponsiveLab() {
  const lab = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(1200);
  const [value, setValue] = useState(930);
  useEffect(() => {
    if (!window.ResizeObserver || !lab.current) return;
    const observer = new ResizeObserver(([entry]) =>
      setAvailable(Math.floor(entry.contentRect.width)),
    );
    observer.observe(lab.current);
    return () => observer.disconnect();
  }, []);
  const width = Math.min(value, available);
  return (
    <>
      <Intro
        label="Design lab"
        title={
          <>
            Room to <em>adapt.</em>
          </>
        }
        description="Resize the sample below. The layout changes with its available width, just as it would in a narrow window or on a phone."
      />
      <div ref={lab} className="frame part lab">
        <label>
          Preview width <output>{width} px</output>
          <input
            aria-label="Preview width"
            type="range"
            min={Math.min(240, available)}
            max={available}
            value={width}
            onChange={(e) => setValue(e.target.valueAsNumber)}
          />
        </label>
        <div id="sample" style={{ width }}>
          <div>
            {["ice", "rabos", "mvbyond", "control"].map((id) => (
              <article key={id}>
                <Photo id={id} />
                <h3>{byId[id].name}</h3>
              </article>
            ))}
          </div>
        </div>
      </div>
      <Related ids={["software", "platforms"]} />
    </>
  );
}
