import CopyEmail from "./CopyEmail";
import Section from "./Section";
import Socials from "./Socials";

const email = "mreesa669@gmail.com";

export default function Footer() {
  return (
    <footer>
      <Section id="contact" number="06" title="Contact">
        <p className="max-w-xl text-muted">Open to data and machine learning roles, research collaboration and graduate study opportunities.</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a href={`mailto:${email}`} className="link break-all font-mono text-lg sm:text-2xl">{email}</a>
          <CopyEmail email={email} />
        </div>
        <p className="mt-3 text-sm text-muted">Semarang, Indonesia</p>
        <div className="mt-6">
          <Socials />
        </div>
        <p className="mt-12 text-sm text-muted">© 2024 Muhammad Reesa Rosyid</p>
      </Section>
    </footer>
  );
}
