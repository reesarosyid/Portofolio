import BlackHole from "../components/BlackHole";
import Certifications from "../components/Certifications";
import Comet from "../components/Comet";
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

// star positions for the little drawing on each skill group
const CONSTELLATIONS = [
  ["4,30", "28,12", "52,22", "80,6", "114,18"],
  ["6,8", "34,26", "58,10", "86,32", "112,24"],
  ["4,20", "30,34", "56,18", "74,30", "110,6"],
];

export default function Home() {
  return (
    <>
      <Header />
      <BlackHole />
      <Comet />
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
              <article key={index} className="reveal card starfield signal">
                <p className="label flex items-start gap-3">
                  <span aria-hidden="true" className="mt-1 h-2 w-2 shrink-0 rounded-full bg-white shadow-[0_0_0_3px_rgb(255_255_255/0.2)]" />
                  <span>{item.journal} · {item.date}</span>
                </p>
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
          {/* the ::before line is the flight path: left edge on mobile, centered from md up */}
          <ol className="relative space-y-8 before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-gradient-to-b before:from-transparent before:via-white/50 before:to-transparent md:before:left-1/2">
            {byExperience(experience).map((item, index) => {
              const left = index % 2 === 0;
              return (
                <li key={index} className={`reveal relative pl-8 md:w-1/2 ${left ? "md:pl-0 md:pr-10" : "md:ml-auto md:pl-10"}`}>
                  <span aria-hidden="true" className={`absolute left-0 top-8 h-px w-8 bg-gradient-to-r from-white/60 to-white/10 md:w-10 ${left ? "md:left-auto md:right-0 md:bg-gradient-to-l" : ""}`} />
                  {/* planet centred on the path; it pings while the role is ongoing */}
                  <span aria-hidden="true" className={`absolute -left-[5.5px] top-[26.5px] h-3 w-3 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff,#525252)] shadow-[0_0_10px_2px_rgb(255_255_255/0.35)] ${left ? "md:-right-[6.5px] md:left-auto" : ""}`}>
                    <span className="absolute -inset-x-2 inset-y-[3px] -rotate-[20deg] rounded-[50%] border border-white/50" />
                    {item.period?.end === "Present" && <span className="absolute inset-0 rounded-full border border-white motion-safe:animate-ping" />}
                  </span>
                  <div className="card starfield">
                    <p className="label">{[item.period?.start, item.period?.end].filter(Boolean).join(" – ")}</p>
                    <div className="mt-2 flex items-start gap-3">
                      {item.img_path && <img src={item.img_path} alt="" className="h-10 w-10 shrink-0 rounded-lg bg-white object-contain grayscale" />}
                      <div className="min-w-0">
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="text-sm">{item.company}</p>
                        <p className="text-xs text-muted">{[item.location, item.type].filter(Boolean).join(" · ")}</p>
                      </div>
                    </div>
                    {item.achievements?.length > 0 && (
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                        {item.achievements.slice(0, 3).map((achievement, i) => (
                          <li key={i}>{achievement}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </Section>

        <Section id="skills" number="04" title="Skills">
          <div className="grid gap-5 md:grid-cols-3">
            {SKILL_GROUPS.map((group, index) => (
              <div key={group} className="reveal card starfield">
                <svg aria-hidden="true" viewBox="0 0 120 40" className="mb-3 h-10 w-[7.5rem] fill-white stroke-white/30">
                  <polyline fill="none" points={CONSTELLATIONS[index % CONSTELLATIONS.length].join(" ")} />
                  {CONSTELLATIONS[index % CONSTELLATIONS.length].map((point, i) => {
                    const [cx, cy] = point.split(",");
                    return <circle key={point} cx={cx} cy={cy} r={i % 2 ? 1.5 : 2.5} stroke="none" />;
                  })}
                </svg>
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
            <div className="reveal card starfield orbit">
              <ul className="space-y-6">
                {byEducation(education).filter((item) => item.show_on_site !== false).map((item, index) => (
                  <li key={index} className="flex items-center gap-4">
                    <div className="satellite">
                      {item.img_path && <img src={item.img_path} alt="" className="h-10 w-10 rounded-full bg-white object-contain p-1 grayscale" />}
                    </div>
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
              <li key={index} className="reveal card starfield nova flex items-start gap-4 pr-12">
                {item.img_path && <img src={item.img_path} alt="" className="h-12 w-12 shrink-0 rounded-full bg-white object-contain p-1.5 grayscale ring-1 ring-white/40 ring-offset-4 ring-offset-bg" />}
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
