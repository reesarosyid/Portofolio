import profile from "../data/dataProfile.json";

const socials = [
  [profile.github, "github", "GitHub"],
  [profile.linkedin, "linkedin", "LinkedIn"],
  [profile.instagram, "instagram", "Instagram"],
].filter(([href]) => href);

export default function Socials() {
  return (
    <ul className="flex gap-3">
      {socials.map(([href, icon, name]) => (
        <li key={icon}>
          <a href={href} target="_blank" rel="noreferrer" className="group block rounded-lg border border-line p-2.5 hover:border-accent hover:bg-accent motion-safe:transition-colors">
            <img src={`/Img/Icon/${icon}.svg`} alt={name} className="h-5 w-5 invert group-hover:invert-0" />
          </a>
        </li>
      ))}
    </ul>
  );
}
