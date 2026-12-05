import profile from "../data/dataProfile.json";
import CopyEmail from "./CopyEmail";
import Section from "./Section";
import Socials from "./Socials";

const { email, contact, location, name } = profile;

export default function Footer() {
  return (
    <footer>
      <Section id="contact" number="06" title="Contact">
        <p className="max-w-xl text-muted">{contact}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a href={`mailto:${email}`} className="link break-all font-mono text-lg sm:text-2xl">{email}</a>
          <CopyEmail email={email} />
        </div>
        <p className="mt-3 text-sm text-muted">{location}</p>
        <div className="mt-6">
          <Socials />
        </div>
        <p className="mt-12 text-sm text-muted">© {new Date().getFullYear()} {name}</p>
      </Section>
    </footer>
  );
}
