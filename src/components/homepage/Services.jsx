import ServiceUi from "../ui/ServiceUi";
import Heading from "../ui/Heading";
import { skills } from "../../data";

export default function Services() {
  const backendAndDb = [...skills.backend, ...skills.database];
  const toolsAndClient = [...skills.tools];

  return (
    <section id="services" className="my-[10%]" aria-label="technical stack">
      <Heading title="tech stack" />
      <div className="space-y-16">
        <ServiceUi
          title="backend & database architecture."
          description="Grounded in structured server-side logic, relational schema normalization, PDO security, and clean MVC implementations."
          items={backendAndDb}
        />
        <ServiceUi
          title="frontend & user interfaces."
          description="Developing responsive, mobile-first layouts utilizing semantic HTML5, modern CSS, Bootstrap 5, and Tailwind CSS."
          items={skills.frontend}
        />
        <ServiceUi
          title="data science & generative ai."
          description="Actively expanding technical competencies into analytical data workflows, text processing, and machine learning models (ongoing academic learning)."
          items={skills.aiData}
        />
        <ServiceUi
          title="tools & developer workflow."
          description="Daily engineering utilities for version control, local server virtualization, database modeling, and interface prototyping."
          items={toolsAndClient}
        />
      </div>
    </section>
  );
}
