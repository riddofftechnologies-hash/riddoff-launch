import { useEffect, useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { pages } from "./routes";
import { Eyebrow, Modal } from "./shared";

const topics = pages.filter(
  (p) => !["home", "missing", "contact"].includes(p.id),
);
const groups = [...new Set(topics.map((p) => p.group))];
type Draft = { subject: string; body: string };

export function Contact() {
  const { search } = useLocation();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [topic, setTopic] = useState("");
  useEffect(() => {
    const id = new URLSearchParams(search).get("for");
    setTopic(topics.find((t) => t.id === id)?.id ?? "");
  }, [search]);
  function preview(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const selected = topics.find((p) => p.id === topic);
    const subject =
      (selected?.group === "RABOS modules" ? "RABOS · " : "") +
      (selected?.name ?? "General enquiry");
    const body =
      String(form.get("message")).trim() +
      "\n\n" +
      String(form.get("person")).trim() +
      "\n" +
      form.get("email");
    setDraft({ subject, body });
  }
  return (
    <section className="frame part contact">
      <div>
        <Eyebrow>Contact Riddoff</Eyebrow>
        <h1>
          Let’s <em>talk.</em>
        </h1>
        <p className="lead">
          Tell us about your project, request a product demo or ask about a
          course. You’ll see the email before you send it.
        </p>
        <a className="quiet" href="mailto:system@riddoff.com">
          system@riddoff.com
        </a>
      </div>
      <form id="brief" onSubmit={preview}>
        <label>
          Your name
          <input
            name="person"
            autoComplete="name"
            maxLength={100}
            pattern=".*\S.*"
            required
          />
        </label>
        <label>
          Email address
          <input
            name="email"
            autoComplete="email"
            maxLength={160}
            type="email"
            required
          />
        </label>
        <label>
          What’s this about?
          <span className="select">
            <select
              name="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              <option value="">General enquiry</option>
              {groups.map((group) => (
                <optgroup label={group} key={group}>
                  {topics
                    .filter((p) => p.group === group)
                    .map((p) => (
                      <option value={p.id} key={p.id}>
                        {p.name}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown size={20} aria-hidden />
          </span>
        </label>
        <label>
          Message
          <textarea
            name="message"
            maxLength={1200}
            rows={4}
            required
            onChange={(e) =>
              e.currentTarget.setCustomValidity(
                e.currentTarget.value.trim() ? "" : "Please add a message.",
              )
            }
          />
        </label>
        <button type="submit" className="btn dark">
          Preview email
        </button>
        <small>Send the draft from your own email app.</small>
      </form>
      {draft && (
        <Modal
          title="Email draft"
          className="drawer notes"
          onClose={() => setDraft(null)}
        >
          <Eyebrow>To system@riddoff.com</Eyebrow>
          <h2>
            Email <em>draft.</em>
          </h2>
          <h3>{draft.subject}</h3>
          <pre>{draft.body}</pre>
          <div className="actions">
            <a
              className="btn dark"
              href={
                "mailto:system@riddoff.com?subject=" +
                encodeURIComponent(draft.subject) +
                "&body=" +
                encodeURIComponent(draft.body.replace(/\n/g, "\r\n"))
              }
            >
              Open email app
            </a>
            <button
              type="button"
              className="quiet"
              onClick={() => setDraft(null)}
            >
              Edit draft
            </button>
          </div>
          <p className="fine">
            Nothing has been sent. Send this draft in your email app, or copy
            the message to your preferred email service.
          </p>
        </Modal>
      )}
    </section>
  );
}
