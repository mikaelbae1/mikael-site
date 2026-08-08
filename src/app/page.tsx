export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Nav */}
      <nav className="sticky top-0 z-10 w-full border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-semibold tracking-tight">
          </a>
          <div className="flex gap-6 text-sm text-muted">
            <a href="#experience" className="hover:text-accent transition-colors">
              Experience
            </a>
            <a href="#education" className="hover:text-accent transition-colors">
              Education
            </a>
            <a href="#skills" className="hover:text-accent transition-colors">
              Skills
            </a>
            <a href="#contact" className="hover:text-accent transition-colors">
              Contact
            </a>
          </div>
        </div>
      </nav>

      <main className="w-full max-w-3xl px-6 py-20">
        {/* Hero */}
        <section className="pb-16">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Mikael Bae
          </h1>
          <p className="mt-4 text-lg text-muted max-w-xl">
            Full Stack Engineer and UCSC graduate with experience building data
            pipelines, AI prompt frameworks, and production-grade systems. Based
            in Anaheim.
          </p>
          <div className="mt-6 flex gap-4 text-sm">
            <a
              href="https://www.linkedin.com/in/mikael-bae"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-accent/30 text-accent px-4 py-2 hover:bg-accent hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/enbae"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-accent/30 text-accent px-4 py-2 hover:bg-accent hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="#contact"
              className="rounded-full bg-accent text-white px-4 py-2 hover:bg-accent/80 transition-colors"
            >
              Get in touch
            </a>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="py-16 border-t border-border">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-accent mb-10">
            Experience
          </h2>

          <div className="space-y-12">
            <article>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                <div>
                  <h3 className="text-lg font-semibold">Full Stack Prompt Engineer</h3>
                  <p className="text-muted">GradFax</p>
                </div>
                <p className="text-sm text-muted mt-1 sm:mt-0">
                  Dec 2025 - Present, Los Angeles, CA
                </p>
              </div>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-foreground/80">
                <li>
                  Designed and maintained end-to-end data pipelines for ingesting,
                  cleaning, and normalizing large-scale college and scholarship datasets.
                </li>
                <li>
                  Engineered structured AI prompt frameworks to translate user
                  preferences (GPA, major, location, campus life) into accurate,
                  explainable school recommendations.
                </li>
                <li>
                  Implemented data quality controls, deduplication logic, and fallback
                  strategies to ensure reliable, production-grade outputs.
                </li>
              </ul>
            </article>

            <article>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                <div>
                  <h3 className="text-lg font-semibold">Data Annotator</h3>
                  <p className="text-muted">Handshake AI</p>
                </div>
                <p className="text-sm text-muted mt-1 sm:mt-0">
                  Feb 2026 - Present, Remote
                </p>
              </div>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-foreground/80">
                <li>
                  Creating domain-tested prompts to evaluate how well AI models handle
                  real-world, complex scenarios.
                </li>
                <li>
                  Data labeling for organizing raw data and transcripts for machine
                  learning algorithms to better understand intent and nuances.
                </li>
                <li>
                  Evaluating AI model outputs and ranking them based on adherence,
                  clarity, and truthfulness.
                </li>
              </ul>
            </article>

            <article>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                <div>
                  <h3 className="text-lg font-semibold">Estimator / Project Engineer</h3>
                  <p className="text-muted">Azurelite Inc</p>
                </div>
                <p className="text-sm text-muted mt-1 sm:mt-0">
                  Feb 2020 - Nov 2021, Rancho Dominguez, CA
                </p>
              </div>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-foreground/80">
                <li>
                  Streamlined project estimation workflows using AutoCAD, Excel, and
                  Bluebeam, improving accuracy and efficiency.
                </li>
                <li>
                  Managed cost tracking and compliance reporting across multiple
                  projects.
                </li>
                <li>
                  Built strong relationships with vendors, subcontractors, and clients,
                  ensuring clear communication and shared project goals.
                </li>
              </ul>
            </article>

            <article>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                <div>
                  <h3 className="text-lg font-semibold">Peer Mentor</h3>
                  <p className="text-muted">UCSC Technology Management Department</p>
                </div>
                <p className="text-sm text-muted mt-1 sm:mt-0">
                  May 2024 - Jun 2025, Santa Cruz, CA
                </p>
              </div>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-foreground/80">
                <li>
                  Mentored peers in developing teamwork, leadership, and time
                  management skills.
                </li>
                <li>
                  Supported a collaborative student network within the engineering and
                  technology community.
                </li>
              </ul>
            </article>

            <article>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                <div>
                  <h3 className="text-lg font-semibold">Attractions Host / Operator</h3>
                  <p className="text-muted">The Walt Disney Company</p>
                </div>
                <p className="text-sm text-muted mt-1 sm:mt-0">
                  Jun 2019 - Feb 2020, Anaheim, CA
                </p>
              </div>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-foreground/80">
                <li>
                  Delivered exceptional guest experiences through strong team
                  collaboration and communication.
                </li>
                <li>
                  Maintained operational and safety standards in a fast-paced,
                  team-oriented environment.
                </li>
              </ul>
            </article>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="py-16 border-t border-border">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-accent mb-10">
            Education
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold">
                University of California, Santa Cruz
              </h3>
              <p className="text-muted">
                B.S. Technology Information Management
              </p>
              <p className="text-sm text-accent font-medium mt-1">
                Baskin Engineering Honors
              </p>
            </div>
            <p className="text-sm text-muted mt-1 sm:mt-0">2025</p>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-16 border-t border-border">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-accent mb-10">
            Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-semibold mb-3">Technical</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Python",
                  "SQL",
                  "C",
                  "AutoCAD",
                  "Bluebeam",
                  "AI Prompt Engineering",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-accent/20 bg-accent/5 text-foreground px-3 py-1 text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold mb-3">Tools and Platforms</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Excel",
                  "Office Suite",
                  "SharePoint",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-accent/20 bg-accent/5 text-foreground px-3 py-1 text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold mb-3">Languages</h3>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-sm">
                  English (Fluent)
                </span>
                <span className="rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-sm">
                  Korean (Working Proficiency)
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 border-t border-border">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-accent mb-10">
            Contact
          </h2>
          <p className="text-lg text-foreground/80 mb-6">
            Interested in working together? Reach out.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 text-sm">
            <a
              href="mailto:mikaelbae1@gmail.com"
              className="rounded-full border border-accent/30 text-accent px-4 py-2 hover:bg-accent hover:text-white transition-colors"
            >
              mikaelbae1@gmail.com
            </a>
            <a
              href="tel:+19494660136"
              className="rounded-full border border-accent/30 text-accent px-4 py-2 hover:bg-accent hover:text-white transition-colors"
            >
              (949) 466-0136
            </a>
            <a
              href="https://www.linkedin.com/in/mikael-bae"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-accent/30 text-accent px-4 py-2 hover:bg-accent hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-border py-8">
      </footer>
    </div>
  );
}
