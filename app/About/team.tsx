const team: { name: string; role: string; photo?: string }[] = [
  { name: "Furqan Zahoor", role: "Project Manager" },
  { name: "Waqar Khan", role: "Assistant Director Operations, Mining & Exploration" },
  { name: "Saboor Ahmad", role: "Legal Advisor" },
  { name: "Sabir Bibi", role: "Project Coordinator" },
];

function AvatarPlaceholder() {
  return (
    <svg viewBox="0 0 212 212" className="w-28 h-28 shrink-0" aria-hidden="true">
      <circle cx="106" cy="106" r="106" fill="#DFE5E7" />
      <circle cx="106" cy="82" r="38" fill="#fff" />
      <path d="M35 184.7C45 151 73 134 106 134s61 17 71 50.7A106 106 0 0 1 35 184.7Z" fill="#fff" />
    </svg>
  );
}

export default function Team() {
  return (
    <section id="team" className="w-full scroll-mt-15 sm:scroll-mt-16 border-t border-black/10 bg-neutral-50 py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-16">
        <h2 className="text-neutral-800 text-3xl md:text-4xl font-libre font-bold">Our Team</h2>
        <div className="mt-3 w-20 h-[3px] bg-red-600" />
        <p className="mt-3 max-w-2xl text-neutral-600 text-[16px] md:text-[17px] leading-relaxed">
          The people behind our operations, projects and compliance.
        </p>

        <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map(({ name, role, photo }) => (
            <li key={name} className="rounded-lg border border-black/10 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="mx-auto flex w-36 aspect-[7/9] items-center justify-center overflow-hidden rounded-xl bg-white">
                {photo ? (
                  <img src={photo} alt={name} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                ) : (
                  <AvatarPlaceholder />
                )}
              </div>
              <div className="mt-5 border-t border-black/10 pt-4">
                <h3 className="text-neutral-800 font-bold text-[18px]">{name}</h3>
                <div className="mt-2 w-10 h-[2px] bg-red-600" />
                <p className="mt-2 text-neutral-600 text-[14px] leading-relaxed">{role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
