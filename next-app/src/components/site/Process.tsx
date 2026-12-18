"use client";

// How one task runs, step by step, with the step a person decides marked; copy is content
// (pages/geoagents.json, process). One worked example runs through every step.
import { useContent } from "../cms/EditorBridge";

export function Process() {
  const { process } = useContent().geoagents;
  return (
    <section className="process wrap" id="process" aria-labelledby="process-title">
      <div className="section-heading">
        <h2 id="process-title">
          {process.title}
          <br />
          <span>{process.highlight}</span>
        </h2>
        <p>{process.intro}</p>
      </div>
      <p className="process-example-label">{process.exampleLabel}</p>
      <ol className="process-steps">
        {process.steps.map((step) => (
          <li key={step.title} className={step.human ? "is-human" : undefined}>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
            <p className="process-example">{step.example}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
