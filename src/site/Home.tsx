import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { products, studies } from "./data";
import {
  Eyebrow,
  Mark,
  Modal,
  PageLink,
  Photo,
  ProjectGrid,
  SectionTitle,
  ServicesList,
} from "./shared";

type HomeProps = {
  paused: boolean;
  onToggleMotion: () => void;
};

const reel = [
  ["lake", "Riddoff Technologies", "Intelligence at work."],
  ["rabos", "RABOS", "From the first enquiry"],
  ["chair", "RABOS", "to the final delivery."],
  ["ice", "ICE", "Ask across apps."],
  ["control", "Riddoff Control", "Review before release."],
  ["mvbyond", "MVBYOND", "Find your next session."],
  ["club", "MVBYOND", "Run the club behind it."],
  ["chaiqr", "ChaiQR", "Order from your table."],
  ["tower", "3D property concept", "Step inside a Dubai apartment."],
  ["lake", "Riddoff Technologies", "Let’s build together."],
] as const;

const frameMs = 2000;
const durationMs = reel.length * frameMs;
const timestamp = (ms: number) =>
  "00:" + String(Math.floor(ms / 1000)).padStart(2, "0");

function StudioReel({ onClose }: { onClose: () => void }) {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(true);
  const index = Math.min(reel.length - 1, Math.floor(time / frameMs));
  const [photo, subject, caption] = reel[index];
  const nextPhoto = reel[index + 1]?.[0];
  const ended = time === durationMs;

  useEffect(() => {
    if (nextPhoto) {
      const image = new Image();
      image.src = "/art/" + nextPhoto + ".webp";
    }
  }, [nextPhoto]);

  useEffect(() => {
    if (!playing || ended) return;
    let last = performance.now();
    const restartClock = () => {
      last = performance.now();
    };
    const interval = window.setInterval(() => {
      if (document.hidden) return;
      const now = performance.now();
      const elapsed = now - last;
      last = now;
      setTime((value) => Math.min(durationMs, value + elapsed));
    }, 100);
    document.addEventListener("visibilitychange", restartClock);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", restartClock);
    };
  }, [playing, ended]);

  function toggle() {
    if (ended) {
      setTime(0);
      setPlaying(true);
    } else {
      setPlaying(!playing);
    }
  }

  const running = playing && !ended;
  return (
    <Modal className="cinema" title="Riddoff studio reel" onClose={onClose}>
      <div id="film" className={running ? undefined : "pause"}>
        <img key={index} src={`/art/${photo}.webp`} alt="" />
        <div key={subject + caption}>
          <Eyebrow>{subject}</Eyebrow>
          <h2>{caption}</h2>
        </div>
      </div>
      <div className="transport">
        <button
          type="button"
          id="playing"
          onClick={toggle}
          aria-label={
            ended ? "Replay reel" : running ? "Pause reel" : "Play reel"
          }
        >
          {running ? (
            <Pause size={20} aria-hidden />
          ) : (
            <Play size={20} fill="currentColor" aria-hidden />
          )}
        </button>
        <input
          type="range"
          min={0}
          max={durationMs}
          step={100}
          value={Math.floor(time / 100) * 100}
          aria-label="Reel progress"
          aria-valuetext={`${timestamp(time)}, ${subject}. ${caption}`}
          onChange={(event) => {
            if (ended) setPlaying(false);
            setTime(event.currentTarget.valueAsNumber);
          }}
        />
        <span>
          {timestamp(time)} / {timestamp(durationMs)}
        </span>
      </div>
    </Modal>
  );
}

function LakeGlints({ paused }: { paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    if (paused || !element) return;
    const ctx = element.getContext("2d");
    if (!ctx) return;
    const { width, height } = element;
    const waves = Array.from({ length: 165 }, () => ({
      x: Math.random(),
      depth: Math.random(),
      phase: Math.random() * Math.PI * 2,
      speed: 1 + Math.random() * 2,
    }));
    let frame = 0;
    let seconds = 0;
    let previous = 0;

    function draw(ms: number) {
      frame = requestAnimationFrame(draw);
      if (ms - previous < 40 || document.body.classList.contains("modal"))
        return;
      seconds += Math.min(60, ms - previous) / 1000;
      previous = ms;
      ctx.clearRect(0, 0, width, height);
      for (const { x, depth, phase, speed } of waves) {
        const u = x * width + Math.sin(seconds * speed * 0.4 + phase) * 12;
        const y =
          8 +
          depth * depth * 150 +
          Math.cos(x * 18 + seconds * speed + phase) * depth * 3;
        const alpha =
          Math.max(0, Math.sin(phase + seconds * speed)) ** 4 * 0.74;
        if (alpha < 0.005) continue;
        const radius = (1 + depth * 2) * (4 + speed * 5) * (0.5 + alpha);
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.beginPath();
        ctx.ellipse(u, y, radius, 0.5 + depth * 0.7, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame);
            if (entry.isIntersecting) frame = requestAnimationFrame(draw);
          });
    if (observer) observer.observe(element);
    else frame = requestAnimationFrame(draw);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, width, height);
    };
  }, [paused]);

  return <canvas ref={canvas} width={1400} height={155} aria-hidden />;
}

function Hero({ paused, onToggleMotion }: HomeProps) {
  const [showReel, setShowReel] = useState(false);
  const lake = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = lake.current;
    const image = scene.current;
    const copy = words.current;
    if (!section || !image || !copy || paused) return;
    let frame = 0;
    function paint() {
      frame = 0;
      const height = Math.max(1, section.offsetHeight);
      const travel = Math.min(height, Math.max(0, window.scrollY));
      image.style.setProperty("--travel", travel * 0.17 + "px");
      image.style.setProperty("--zoom", String(1 + (0.075 * travel) / height));
      copy.style.transform = `translateY(${-0.07 * travel}px)`;
    }
    function requestUpdate() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    paint();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      cancelAnimationFrame(frame);
      image.style.removeProperty("--travel");
      image.style.removeProperty("--zoom");
      copy.style.removeProperty("transform");
    };
  }, [paused]);

  function explore() {
    const section = document.getElementById("products");
    section?.focus({ preventScroll: true });
    section?.scrollIntoView({
      behavior: paused ? "instant" : "smooth",
      block: "start",
    });
  }

  return (
    <>
      <section className="lake" ref={lake}>
        <div className="scene" ref={scene}>
          <img
            id="lakeimg"
            src="/art/lake.webp"
            {...{ fetchpriority: "high" }}
            alt="The Riddoff ribbon in emerald glass, suspended over a mountain lake"
          />
          <LakeGlints paused={paused || showReel} />
        </div>
        <div className="frame heroh">
          <div className="herowords" ref={words}>
            <Eyebrow>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2.2"
                aria-hidden
              >
                {Array.from({ length: 12 }, (_, i) => (
                  <path
                    key={i}
                    transform={`rotate(${i * 30} 12 12)`}
                    d="M12 1v7"
                  />
                ))}
              </svg>{" "}
              AI &amp; software studio
            </Eyebrow>
            <h1>
              <span>Intelligence</span>{" "}
              <span>
                at <em>work.</em>
              </span>
            </h1>
            <p>
              We build AI products and custom software for the way your business
              runs.
            </p>
            <div className="actions">
              <button type="button" className="btn green" onClick={explore}>
                Explore products
              </button>
              <button
                type="button"
                className="play"
                onClick={() => setShowReel(true)}
                aria-haspopup="dialog"
              >
                <i>
                  <Play
                    size={16}
                    fill="currentColor"
                    strokeWidth={1}
                    aria-hidden
                  />
                </i>
                Play reel
              </button>
            </div>
          </div>
          <div className="herofoot">
            <button type="button" className="scrollhint" onClick={explore}>
              <i /> Scroll to explore
            </button>
            <button
              type="button"
              className="motion"
              onClick={onToggleMotion}
              aria-label={paused ? "Play motion" : "Pause motion"}
            >
              {paused ? (
                <Play size={14} fill="currentColor" aria-hidden />
              ) : (
                <Pause size={14} fill="currentColor" aria-hidden />
              )}
              <span>{paused ? "Play motion" : "Pause motion"}</span>
            </button>
          </div>
        </div>
      </section>
      {showReel && <StudioReel onClose={() => setShowReel(false)} />}
    </>
  );
}

function ProductJourney({ paused }: { paused: boolean }) {
  const [active, setActive] = useState(0);
  const scenes = useRef<HTMLElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const last = products.length - 1;

  useEffect(() => {
    const section = scenes.current;
    const panel = sticky.current;
    if (!section || !panel || paused) return;
    let frame = 0;
    function update() {
      frame = 0;
      const span = section.offsetHeight - window.innerHeight;
      if (span <= 0 || getComputedStyle(panel).position !== "sticky") return;
      const progress = Math.max(
        0,
        Math.min(1, -section.getBoundingClientRect().top / span),
      );
      setActive(Math.round(progress * last));
    }
    function requestUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      cancelAnimationFrame(frame);
    };
  }, [paused, last]);

  function select(index: number) {
    const section = scenes.current;
    const panel = sticky.current;
    if (!section || !panel) return;
    const span = section.offsetHeight - window.innerHeight;
    if (
      paused ||
      span <= 0 ||
      !last ||
      getComputedStyle(panel).position !== "sticky"
    ) {
      setActive(index);
      return;
    }
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (span * index) / last, behavior: "smooth" });
  }

  return (
    <section
      className="scenes"
      ref={scenes}
      id="products"
      tabIndex={-1}
      aria-label="Product collection"
    >
      <div className="sticky frame" ref={sticky}>
        <div className="storycopy">
          <Eyebrow>Our products</Eyebrow>
          <div className="storynav" role="group" aria-label="Choose a product">
            {products.map((product, i) => (
              <button
                type="button"
                key={product.id}
                aria-pressed={active === i}
                aria-controls={`story-${product.id}`}
                onClick={() => select(i)}
              >
                <i />
                {product.name}
              </button>
            ))}
          </div>
          <div className="storyinfo" aria-live="polite">
            {products.map((product, i) => (
              <article
                id={`story-${product.id}`}
                key={product.id}
                hidden={active !== i}
              >
                <h2>{product.line}</h2>
                <p>{product.desc}</p>
                <PageLink id={product.id} className="btn dark">
                  Explore {product.name}
                </PageLink>
              </article>
            ))}
          </div>
        </div>
        <div className="storyart" aria-hidden>
          {products.map((product, i) => (
            <figure
              key={product.id}
              className={i === active ? "poster shown" : "poster"}
            >
              <Photo id={product.id} alt="" />
              <Mark id={product.id} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Home({ paused, onToggleMotion }: HomeProps) {
  return (
    <>
      <Hero paused={paused} onToggleMotion={onToggleMotion} />
      <ProductJourney paused={paused} />
      <section className="ink">
        <div className="frame part">
          <SectionTitle
            label="Selected projects"
            title={
              <>
                Work in <em>focus.</em>
              </>
            }
            to="work"
            action="All projects"
          />
          <ProjectGrid ids={studies.slice(0, 4).map((study) => study.id)} />
        </div>
      </section>
      <section className="frame part expertise">
        <div>
          <SectionTitle
            label="Services"
            title={
              <>
                What we <em>build.</em>
              </>
            }
          />
          <PageLink id="services" className="quiet">
            All services
          </PageLink>
        </div>
        <ServicesList />
      </section>
      <section className="approach">
        <div className="frame part reveal">
          <Eyebrow>Working with Riddoff</Eyebrow>
          <h2>
            Start with a problem your team faced <em>this week.</em>
          </h2>
          <div className="actions">
            <PageLink id="solutions" className="btn dark">
              Find a solution
            </PageLink>
            <PageLink id="industries" className="quiet">
              Browse industries
            </PageLink>
          </div>
        </div>
      </section>
    </>
  );
}
