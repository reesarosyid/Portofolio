import Certificates from "../components/Certificates";
import Circuit from "../components/Circuit";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ProjectCard from "../components/ProjectCard";
import Section from "../components/Section";
import Socials from "../components/Socials";
import certificates from "../data/dataCertificate.json";
import education from "../data/dataEducation.json";
import experience from "../data/dataExperience.json";
import profile from "../data/dataProfile.json";
import projects from "../data/dataProject.json";
import publications from "../data/dataPublication.json";
import skills from "../data/dataSkill.json";

const proof = [
  [publications.length, "publications"],
  [profile.gpa, profile.gpa_label],
  [certificates.length, "certifications"],
  [profile.award, profile.award_label],
].filter(([value]) => value);

const skillGroups = ["Machine Learning & Research", "Programming", "Data Engineering & Tools", "Soft Skills"];

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-5">
        <section id="about" className="relative scroll-mt-16 py-16 sm:py-24">
          <Circuit />
          <div className="relative flex flex-col-reverse items-start gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="label mb-4">{profile.location}</p>
              <h1 className="text-5xl font-semibold tracking-tighter text-accent sm:text-6xl">{profile.name}</h1>
              <p className="mt-4 text-xl font-medium sm:text-2xl">
                <span className="text-accent">{profile.headline}</span> <span className="font-normal text-muted">{profile.tagline}</span>
              </p>
              <p className="mt-4 text-muted">
                {profile.intro}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className="btn-primary">View Projects <span aria-hidden="true" className="arrow">→</span></a>
                {profile.resume && (
                  <a href={encodeURI(profile.resume)} download className="btn-ghost">Download Resume</a>
                )}
              </div>
              <div className="mt-6">
                <Socials />
              </div>
            </div>
            {profile.photo && <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="h-36 w-36 rounded-full border border-line object-cover grayscale sm:h-56 sm:w-56" />}
          </div>
        </section>

        <ul aria-label="Highlights" className="mb-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-4">
          {proof.map(([value, label]) => (
            <li key={label} className="bg-surface p-5 hover:bg-line motion-safe:transition-colors">
              <p className="font-mono text-2xl font-medium text-accent sm:text-3xl">{value}</p>
              <p className="mt-1 text-sm text-muted">{label}</p>
            </li>
          ))}
        </ul>

        <Section id="projects" number="01" title="Featured Projects">
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} number={index + 1} />
            ))}
          </div>
        </Section>

        <Section id="publications" number="02" title="Publications">
          <div className="space-y-5">
            {publications.map((item, index) => (
              <article key={index} className="reveal card">
                <p className="label">{item.journal} · {item.date}</p>
                <h3 lang={item.lang || undefined} className="mt-2 text-lg font-semibold">{item.title}</h3>
                {item.finding && <p className="mt-3 text-sm">{item.finding}</p>}
                {item.abstract && (
                  <details className="mt-3 text-sm">
                    <summary className="cursor-pointer font-medium text-accent underline-offset-4 hover:underline">Abstract</summary>
                    <p lang={item.lang || undefined} className="mt-2 text-muted">{item.abstract}</p>
                  </details>
                )}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <ul aria-label="Contributors" className="flex">
                    {(item.img_path || []).map((img, index) => (
                      <li key={index} className="-ml-2 first:ml-0">
                        <img src={img} alt={`Contributor ${index + 1}`} className="h-9 w-9 rounded-full border-2 border-surface bg-white object-cover grayscale" />
                      </li>
                    ))}
                  </ul>
                  {item.doi && <a href={item.doi} target="_blank" rel="noreferrer" className="btn-ghost">View DOI <span aria-hidden="true" className="arrow">→</span></a>}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" number="03" title="Experience">
          <ol className="space-y-10 border-l border-line pl-6">
            {experience.map((item, index) => (
              <li key={index} className="reveal relative">
                <span aria-hidden="true" className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-accent bg-bg" />
                <p className="label">{[item.period?.start, item.period?.end].filter(Boolean).join(" – ")}</p>
                <div className="mt-2 flex items-start gap-3">
                  {item.img_path && <img src={item.img_path} alt="" className="h-10 w-10 shrink-0 rounded-lg bg-white object-contain grayscale" />}
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm">{item.company}</p>
                    <p className="text-xs text-muted">{[item.location, item.type].filter(Boolean).join(" · ")}</p>
                  </div>
                </div>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                  {(item.achievements || []).slice(0, 3).map((achievement, i) => (
                    <li key={i}>{achievement}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" number="04" title="Skills">
          <div className="grid gap-5 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group} className="reveal card">
                <h3 className="mb-4 font-semibold">{group}</h3>
                <ul className="flex flex-wrap gap-2">
                  {skills.filter((item) => item.group === group).map((item, index) => (
                    <li key={index} className="tag">{item.skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="education" number="05" title="Education & Certifications">
          <div className="grid items-start gap-5 md:grid-cols-2">
            <div className="reveal card">
              <h3 className="mb-4 font-semibold">Education</h3>
              <ul className="space-y-5">
                {education.filter((item) => item.show_on_site !== false).map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    {item.img_path && <img src={item.img_path} alt="" className="h-10 w-10 shrink-0 rounded-lg bg-white object-contain p-1 grayscale" />}
                    <div className="text-sm">
                      <p className="font-medium">{item.school}</p>
                      <p className="text-muted">{[item.field, [item.start_date, item.end_date].filter(Boolean).join("–")].filter(Boolean).join(" · ")}</p>
                      {item.grade && <p className="text-muted">Grade: {item.grade}</p>}
                      {item.thesis && item.thesis !== "-" && <p className="mt-1 text-muted">Thesis: {item.thesis}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <Certificates />
          </div>
        </Section>
      </main>
      <div className="mx-auto max-w-5xl px-5">
        <Footer />
      </div>
    </>
  );
}
