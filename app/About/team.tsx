const team: { name: string; role: string; photo?: string }[] = [
  { name: "Furqan Zahoor", role: "Project Manager" },
  { name: "Waqar Khan", role: "Assistant Director Operations, Mining & Exploration" },
  { name: "Saboor Ahmad", role: "Legal Advisor" },
  { name: "Sabir Bibi", role: "Project Coordinator" },
];

export default function Team() {
  return (
    <section id="team" className="w-full scroll-mt-15 sm:scroll-mt-16 bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-16">
        <h2 className="text-neutral-800 text-3xl md:text-4xl font-libre font-bold">Our Team</h2>
        <div className="mt-3 w-20 h-[3px] bg-red-600" />

        <ul className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {team.map(({ name, role, photo }) => (
            <li key={name} className="flex flex-col items-center text-center">
              <div className="w-32 aspect-[7/9] overflow-hidden rounded-xl border border-black/10 bg-[#efeeea]">
                {photo && (
                  <img src={photo} alt={name} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                )}
              </div>
              <h3 className="mt-4 text-neutral-800 font-bold text-[17px]">{name}</h3>
              <p className="mt-1 text-neutral-600 text-[14px] leading-snug">{role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
