import { useState } from "react";
import { courses } from "./data";
import {
  Accordion,
  ContactLink,
  External,
  Eyebrow,
  Intro,
  PageLink,
  Related,
} from "./shared";

const formats = ["All programmes", "Project bootcamps", "Self-paced"] as const;

function CourseTitle({ name }: { name: string }) {
  const split = name.indexOf(": ");
  if (split < 0) return <>{name}</>;
  return (
    <>
      {name.slice(0, split + 1)} <em>{name.slice(split + 2)}</em>
    </>
  );
}

export function Academy() {
  const [format, setFormat] = useState<(typeof formats)[number]>(formats[0]);
  const visible = courses.filter(
    (course) =>
      format === formats[0] ||
      format === (course.weeks ? formats[2] : formats[1]),
  );

  return (
    <>
      <Intro
        label="Riddoff Academy"
        title={
          <>
            Learn by <em>building.</em>
          </>
        }
        description="Choose a project bootcamp or a focused course. For a longer programme, compare the three applied AI tracks."
        actions={
          <>
            <PageLink id="masterclass" className="btn dark">
              View masterclass
            </PageLink>
            <External href="https://ed.riddoff.com/">Education portal</External>
            <PageLink id="jobs" className="quiet">
              Looking for careers?
            </PageLink>
          </>
        }
      />
      <section
        className="frame part catalogue"
        aria-label="Programme catalogue"
      >
        <div
          className="tags"
          role="group"
          aria-label="Filter by programme format"
        >
          {formats.map((label, i) => (
            <button
              type="button"
              key={label}
              data-course={i}
              aria-pressed={format === label}
              aria-controls="academy-courses"
              onClick={() => setFormat(label)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="courselist" id="academy-courses" aria-live="polite">
          {visible.map((course) => (
            <PageLink
              key={course.id}
              id={course.id}
              className={course.weeks ? "course self" : "course boot"}
            >
              <img loading="lazy" alt="" src={course.img} />
              <div>
                <Eyebrow>{course.category}</Eyebrow>
                <h3>
                  <CourseTitle name={course.name} />
                </h3>
                <p>
                  {course.hours} hours ·{" "}
                  {course.weeks ? `${course.weeks} weeks` : "Bootcamp"}
                </p>
              </div>
            </PageLink>
          ))}
        </div>
      </section>
    </>
  );
}

export function Course({ id }: { id: string }) {
  const index = courses.findIndex((course) => course.id === id);
  if (index === -1) {
    return (
      <Intro
        label="Riddoff Academy"
        title="Course not found"
        description="Browse the Academy to find a course or project bootcamp."
        actions={
          <PageLink id="academy" className="btn dark">
            All programmes
          </PageLink>
        }
      />
    );
  }
  const course = courses[index];
  const next = courses[(index + 1) % courses.length];

  return (
    <>
      <Intro
        label={
          <>
            <PageLink id="academy">Academy</PageLink> / {course.category}
          </>
        }
        title={<CourseTitle name={course.name} />}
        description={course.desc}
        actions={
          <>
            <ContactLink id={course.id}>Ask about enrolment</ContactLink>
            <External href="https://ed.riddoff.com/">Education portal</External>
          </>
        }
      />
      <div className="frame part syllabus">
        <div>
          <Eyebrow>{course.weeks ? "Self-paced" : "Project bootcamp"}</Eyebrow>
          <h2>
            {course.hours} <em>hours</em>
          </h2>
          <p>
            {course.weeks ? `${course.weeks} weeks of study. ` : ""}
            Confirm the next start date and fees with the Academy.
          </p>
        </div>
        <div>
          <Eyebrow>Syllabus</Eyebrow>
          {course.syllabus.map((topic) => (
            <div key={topic} className="row">
              {topic}
            </div>
          ))}
        </div>
      </div>
      <Related ids={[next.id, "academy", "masterclass"]} />
    </>
  );
}

const tracks = [
  [
    "Operator · 8 weeks",
    "Build no-code workflows and learn to present a working automation to a client.",
    "automation",
  ],
  [
    "Engineer · 14 weeks",
    "Work from language models and data preparation through agent orchestration, deployment and evaluation. Finish with a capstone review.",
    "ai-agents-orchestration",
    "mlops-model-deployment",
  ],
  [
    "Architect · 10 weeks",
    "In this invitation-only fellowship, review AI architecture with peers and weigh the cost, performance and governance of a proposed system.",
    "platforms",
  ],
];

export function Masterclass() {
  return (
    <>
      <Intro
        label="Riddoff Academy"
        title={
          <>
            Applied <em>AI.</em>
          </>
        }
        description="Compare the learning tracks and ask about the next cohort. Dates and tuition are confirmed by the Academy."
        actions={
          <>
            <ContactLink id="masterclass">
              Ask about the next intake
            </ContactLink>
            <External href="https://ed.riddoff.com/">Education portal</External>
          </>
        }
      />
      <Accordion items={tracks} />
      <Related ids={["academy", "company"]} />
    </>
  );
}
