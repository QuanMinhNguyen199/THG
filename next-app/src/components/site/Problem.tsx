"use client";

// What the organisation struggles with before GEOagents; its copy is content (pages/geoagents.json, problem).
import { useContent } from "../cms/EditorBridge";

export function Problem() {
  const { problem } = useContent().geoagents;
  return (
    <section className="problem wrap" id="problem" aria-labelledby="problem-title">
      <div className="section-heading">
        <h2 id="problem-title">
          {problem.title}
          <br />
          <span>{problem.highlight}</span>
        </h2>
        <p>{problem.body}</p>
      </div>
      <ul className="problem-list">
        {problem.items.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
