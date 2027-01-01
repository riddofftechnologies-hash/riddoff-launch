import { useState } from "react";
import { Maximize2, Plus } from "lucide-react";
import { modules, products, shots } from "./data";
import {
  ContactLink,
  Editorial,
  External,
  Eyebrow,
  Intro,
  Mark,
  Modal,
  PageLink,
  Photo,
  Related,
  SectionTitle,
  SplitHead,
  Steps,
} from "./shared";

export function Products() {
  return (
    <>
      <Intro
        label="The Riddoff portfolio"
        title={
          <>
            Our <em>products.</em>
          </>
        }
        description="Explore business operations, AI agents and fitness communities. Choose a product to see how it works and what’s available."
      />
      <div className="frame productindex">
        {products.map((product) => (
          <PageLink
            key={product.id}
            id={product.id}
            className="productrow reveal"
          >
            <figure className="poster" aria-hidden="true">
              <Photo id={product.id} alt="" />
              <Mark id={product.id} />
            </figure>
            <div>
              <Eyebrow>{product.status}</Eyebrow>
              <h2>{product.name}</h2>
              <h3>{product.category}</h3>
              <p>{product.desc}</p>
              <span className="quiet">Explore {product.name}</span>
            </div>
          </PageLink>
        ))}
      </div>
      <Related ids={["solutions", "services"]} label="Explore next" />
    </>
  );
}

function Capture({ shot }: { shot: (typeof shots)[number] }) {
  const [zoomed, setZoomed] = useState(false);
  const [file, label] = shot;
  const src = `/product-visuals/${file}.png`;
  const alt = `RABOS · ${label}`;

  return (
    <>
      <button
        type="button"
        id="rabos-screen"
        className="capture"
        data-act="zoom"
        aria-label={`Enlarge ${label}`}
        aria-haspopup="dialog"
        onClick={() => setZoomed(true)}
      >
        <img src={src} alt={alt} loading="lazy" decoding="async" />
        <i>
          <Maximize2 aria-hidden="true" size={20} strokeWidth={1.6} />
        </i>
      </button>
      {zoomed && (
        <Modal className="zoom" title={alt} onClose={() => setZoomed(false)}>
          <img src={src} alt={alt} />
        </Modal>
      )}
    </>
  );
}

function Gallery() {
  const [selected, setSelected] = useState(0);
  return (
    <section
      id="gallery"
      className="frame part gallery"
      aria-labelledby="rx-gallery-title"
    >
      <SectionTitle
        label="RABOS interface gallery"
        title={
          <span id="rx-gallery-title">
            Inside the <em>product.</em>
          </span>
        }
      />
      <div className="tags" role="group" aria-label="Choose a RABOS screen">
        {shots.map(([file, label], index) => (
          <button
            key={file}
            type="button"
            data-shot={index}
            aria-controls="rabos-screen"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            {label}
          </button>
        ))}
      </div>
      <Capture shot={shots[selected]} />
      <small aria-live="polite">
        {shots[selected][1]} · Features vary by implementation.
      </small>
    </section>
  );
}

function RabosModules() {
  return (
    <section
      id="modules"
      className="frame part"
      aria-labelledby="rx-modules-title"
    >
      <SectionTitle
        label="RABOS modules"
        title={
          <span id="rx-modules-title">
            Follow the <em>order.</em>
          </span>
        }
      />
      <div className="modulelist">
        {modules.map((module) => (
          <PageLink key={module.id} id={module.id} className="modulelink">
            <b>
              {module.name}
              {module.status && <small> {module.status}</small>}
            </b>
            <span>{module.line}</span>
          </PageLink>
        ))}
      </div>
    </section>
  );
}

function Rabos() {
  return (
    <>
      <RabosModules />
      <Editorial
        id="intelligence"
        label="Intelligence concept"
        title={
          <span id="rx-intelligence-heading">
            Why did the margin <em>change?</em>
          </span>
        }
        description="Follow the difference between an estimated cost and a supplier bill. See which record changed before assigning a follow-up."
        action={
          <PageLink id="intelligence" className="quiet">
            Explore the example
          </PageLink>
        }
      />
      <Gallery />
      <div id="solutions">
        <Related
          ids={["factory", "retail", "professional"]}
          label="RABOS by industry"
        />
      </div>
    </>
  );
}

const memberViews = [
  ["Member", "Compare sessions, find a coach and enquire about a place."],
  [
    "Trainer",
    "Check the roster and plan a class for the group, whether you coach independently or at a club.",
  ],
  [
    "Gym owner",
    "Manage memberships and class timetables. Coordinate your managers and front desk team so they can handle member check-ins.",
  ],
];

function Mvbyond() {
  return (
    <>
      <section className="frame part">
        <div className="mv">
          <figure className="poster">
            <Photo id="club" alt="" />
          </figure>
          <div>
            <Eyebrow>One MVBYOND account</Eyebrow>
            <h2>
              One class, <em>three views.</em>
            </h2>
            {memberViews.map(([role, detail], index) => (
              <details key={role} name="role" open={index === 0}>
                <summary>
                  {role}
                  <Plus aria-hidden="true" size={24} strokeWidth={1.6} />
                </summary>
                <p>{detail}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <Related ids={["fitness", "software"]} label="Explore next" />
    </>
  );
}

function Control({ cta }: { cta: string }) {
  // Retain the original chapter links as the release story moves into one section.
  return (
    <>
      <div id="founder-company">
        <Editorial
          id="dots"
          label="The Dots"
          title={
            <span id="rx-dots-title">
              Different roles. One <em>decision.</em>
            </span>
          }
          description="The Master Dot proposes a plan. Support brings the original report, engineering prepares a change and operations tracks what is still waiting. The founder decides whether to release."
          action={
            <span id="commercialization">
              <ContactLink id="control" className="quiet">
                {cta}
              </ContactLink>
            </span>
          }
        />
      </div>
      <div id="vision">
        <Related ids={["ice", "automation"]} label="Explore next" />
      </div>
    </>
  );
}

export function Product({ id }: { id: string }) {
  const product = products.find((item) => item.id === id);
  if (!product) return null;
  return (
    <>
      <SplitHead
        label={<>Products &nbsp; / &nbsp; {product.status}</>}
        title={product.name}
        description={product.desc}
        photo={id}
        badge={<Mark id={id} />}
        actions={
          <>
            <ContactLink id={id} className="btn">
              {product.cta}
            </ContactLink>
            {id === "rabos" ? (
              <External href="https://erp.riddoff.com">Customer login</External>
            ) : (
              <a className="quiet" href="#how-it-works">
                See how it works
              </a>
            )}
          </>
        }
      />
      {id === "rabos" && (
        <nav
          className="frame chapters"
          id="rx-rabos-overview"
          aria-label="RABOS chapters"
        >
          <a className="quiet" href="#modules">
            Modules
          </a>
          <a className="quiet" href="#intelligence">
            Intelligence
          </a>
          <a className="quiet" href="#solutions">
            Industries
          </a>
          <a className="quiet" href="#gallery">
            Gallery
          </a>
        </nav>
      )}
      <div
        id={
          id === "control"
            ? "governance"
            : id === "rabos"
              ? "rx-factory-title"
              : undefined
        }
      >
        <Steps key={id} item={product} title={product.example} />
      </div>
      {id === "rabos" && <Rabos />}
      {id === "control" && <Control cta={product.cta} />}
      {id === "mvbyond" && <Mvbyond />}
      {id === "ice" && (
        <>
          <Editorial
            label="Cross-device agents"
            title={
              <>
                Ask here. Review <em>there.</em>
              </>
            }
            description="Start a task on the desktop, inspect its source in a browser and review a proposed action from a phone. A pilot starts by agreeing which tools each agent may read or change."
            action={
              <ContactLink id="ice" className="quiet">
                {product.cta}
              </ContactLink>
            }
          />
          <Related ids={["control", "cloud", "mvbyond"]} label="Explore next" />
        </>
      )}
    </>
  );
}

const moduleScreens: Record<string, string> = {
  crm: "crm-workflow-builder",
  manufacturing: "manufacturing-production-orders",
  reports: "manufacturing-reports",
};

export function ModulePage({ id }: { id: string }) {
  const module = modules.find((item) => item.id === id);
  if (!module) return null;
  const shot = shots.find(([file]) => file === moduleScreens[id]);
  const status = module.status;
  return (
    <>
      <Intro
        label={
          <>
            <PageLink id="rabos">RABOS</PageLink> &nbsp; / &nbsp; {module.name}
            {status && ` · ${status}`}
          </>
        }
        title={module.line}
        description={module.desc}
        actions={
          <>
            <ContactLink id={id} className="btn">
              {status ? "Discuss this concept" : "Request a walkthrough"}
            </ContactLink>
            <a className="quiet" href="#how-it-works">
              Try the example
            </a>
          </>
        }
      />
      <Steps key={id} item={module} title={module.example} />
      {shot && (
        <section className="frame part">
          <SectionTitle label="RABOS interface" title={shot[1]} />
          <Capture key={id} shot={shot} />
        </section>
      )}
      <Related
        ids={[module.related, "rabos", "erp"]}
        label="Continue exploring"
      />
    </>
  );
}
