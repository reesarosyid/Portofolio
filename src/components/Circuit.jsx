// Decorative quantum circuit behind the hero.
export default function Circuit() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full text-accent opacity-[0.07] [mask-image:linear-gradient(to_right,transparent_35%,black)]" viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M0 60H800M0 150H800M0 240H800M250 60V150M520 150V240M680 60V240" />
      <path d="M110 40h40v40h-40zM360 130h40v40h-40zM590 220h40v40h-40zM430 40h40v40h-40zM180 220h40v40h-40z" />
      <circle cx="250" cy="60" r="5" fill="currentColor" />
      <circle cx="250" cy="150" r="12" />
      <circle cx="520" cy="150" r="5" fill="currentColor" />
      <circle cx="520" cy="240" r="12" />
      <circle cx="680" cy="60" r="5" fill="currentColor" />
      <circle cx="680" cy="240" r="12" />
    </svg>
  );
}
