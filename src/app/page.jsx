import BlackHole from "../components/BlackHole";
import Certifications from "../components/Certifications";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ProjectCard from "../components/ProjectCard";
import Section from "../components/Section";
import Socials from "../components/Socials";
import Tools from "../components/Tools";
import awards from "../data/dataAward.json";
import education from "../data/dataEducation.json";
import experience from "../data/dataExperience.json";
import profile from "../data/dataProfile.json";
import projects from "../data/dataProject.json";
import publications from "../data/dataPublication.json";
import skills from "../data/dataSkill.json";
import { byAward, byEducation, byExperience, byProject, byPublication } from "../lib/order.mjs";
import { SKILL_GROUPS } from "../lib/site.mjs";

export default function Home() {
  return (
    <>
      <Header />
      <BlackHole />
      <main>
        <section id="about" className="relative scroll-mt-16">
          <div className="relative mx-auto flex max-w-5xl flex-col-reverse items-start gap-16 px-5 pb-24 pt-16 lg:min-h-[44rem] lg:flex-row lg:items-center lg:justify-between lg:py-24">
            {/* the backing keeps text readable over the brightest pixels */}
            <div className="max-w-xl rounded-2xl bg-bg/[0.85] [box-shadow:0_0_32px_24px_rgb(10_10_10/0.85)] lg:max-w-lg">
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
                <a href="/resume.pdf" download={`Resume_${profile.name.replace(/\s+/g, "_")}.pdf`} className="btn-ghost">Generate Resume</a>
              </div>
              <div className="mt-6">
                <Socials />
              </div>
            </div>
            <div data-blackhole-anchor className="flex h-56 w-56 shrink-0 items-center justify-center self-center lg:mr-12">
              {profile.photo && <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="h-40 w-40 rounded-full bg-black object-cover grayscale lg:h-56 lg:w-56" />}
            </div>
          </div>
        </section>

        {/* dims the background black hole so text on every section stays readable */}
        <div className="bg-[linear-gradient(to_bottom,transparent,rgb(10_10_10/0.83)_4rem)]">
        <div className="mx-auto max-w-5xl px-5">
        <Section id="projects" number="01" title="Featured Projects">
          <div className="grid gap-5 md:grid-cols-2">
            {byProject(projects).map((project, index) => (
              <ProjectCard key={index} project={project} number={index + 1} />
            ))}
          </div>
        </Section>

        <Section id="publications" number="02" title="Publications">
          <div className="space-y-5">
            {byPublication(publications).map((item, index) => (
              <article key={index} className="reveal card">
                <p className="label">{item.journal} · {item.date}</p>
                <h3 lang={item.lang || undefined} className="mt-2 text-lg font-semibold">{item.title}</h3>
                {item.authors?.length > 0 && (
                  <p className="mt-2 text-sm text-muted">
                    {item.authors.map((author, i) => (
                      <span key={i}>
                        {i > 0 && "; "}
                        {author.trim() === profile.author_name?.trim() ? <strong className="font-semibold text-accent">{author}</strong> : author}
                      </span>
                    ))}
                  </p>
                )}
                {item.finding && <p className="mt-3 text-sm">{item.finding}</p>}
                {item.abstract && (
                  <details className="mt-3 text-sm">
                    <summary className="cursor-pointer font-medium text-accent underline-offset-4 hover:underline">Abstract</summary>
                    <p lang={item.lang || undefined} className="mt-2 text-muted">{item.abstract}</p>
                  </details>
                )}
                {item.doi && (
                  <p className="mt-5">
                    <a href={item.doi} target="_blank" rel="noreferrer" className="btn-ghost">View DOI <span aria-hidden="true" className="arrow">→</span></a>
                  </p>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" number="03" title="Experience">
          <ol className="space-y-10 border-l border-line pl-6">
            {byExperience(experience).map((item, index) => (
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
          <div className="grid gap-5 md:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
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
          <Tools />
        </Section>

        <Section id="education" number="05" title="Education">
            <div className="reveal card">
              <ul className="space-y-6">
                {byEducation(education).filter((item) => item.show_on_site !== false).map((item, index) => (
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
        </Section>

        <Section id="certifications" number="06" title="Certifications">
          <Certifications />
        </Section>

        <Section id="awards" number="07" title="Honors & Awards">
          <ul className="space-y-5">
            {byAward(awards).map((item, index) => (
              <li key={index} className="reveal card flex items-start gap-4">
                {item.img_path && <img src={item.img_path} alt="" className="h-12 w-12 shrink-0 rounded-lg bg-white object-contain p-1 grayscale" />}
                <div className="min-w-0 text-sm">
                  <h3 className="text-base font-semibold">{item.title}</h3>
                  {item.affiliation && <p className="mt-1 text-ink">{item.affiliation}</p>}
                  {item.date && <p className="label mt-1">{item.date}</p>}
                  {item.description && <p className="mt-3 text-muted">{item.description}</p>}
                </div>
              </li>
            ))}
          </ul>
        </Section>
        </div>
        </div>
      </main>
      <div className="bg-bg/[0.83]">
        <div className="mx-auto max-w-5xl px-5">
          <Footer />
        </div>
      </div>
    </>
  );
}
