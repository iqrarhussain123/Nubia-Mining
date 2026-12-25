import ContactUs from "./contactus";

const cards = [
  {
    title: "Phone",
    note: "Monday to Friday, 9:00 AM – 6:00 PM",
    links: [
      { label: "051 616 2000", href: "tel:+92516162000" },
      { label: "051 616 4000", href: "tel:+92516164000" },
    ],
  },
  {
    title: "Email",
    note: "Responses within one business day",
    links: [
      { label: "support@nubiamining.com", href: "mailto:support@nubiamining.com" },
      { label: "hr@nubiamining.com", href: "mailto:hr@nubiamining.com" },
    ],
  },
];

export default function Page() {
  return (
    <div className="bodyelement relative w-full bg-white">
      <div className="relative w-full h-110 md:h-130 flex items-center justify-center bg-[url('/aboutimg3.jpg')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative w-full max-w-7xl px-4 md:px-8 lg:px-16 flex justify-center md:justify-start">
          <div className="onstartanimation [animation-delay:0.2s] w-full max-w-140 p-6 py-8 bg-white/95 shadow-lg border border-black/10">
            <p className="text-neutral-500 font-mono text-[14px]">Nubia Mining / Contact</p>
            <h1 className="mt-3 text-[22px] md:text-[24px] text-neutral-800 font-bold leading-snug">
              Talk to us about products, services and partnerships.
            </h1>
            <div className="my-3 w-full h-0.5 bg-red-600/80" />
            <p className="text-[14px] md:text-[15px] text-neutral-600 leading-relaxed">
              Whether you are enquiring about our operations or looking for general information, our
              team is available to assist you.
            </p>
          </div>
        </div>
      </div>

      <section className="w-full py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-16">
          <h2 className="text-neutral-800 text-3xl md:text-4xl font-libre font-bold">Get in Touch</h2>
          <div className="mt-3 w-20 h-[3px] bg-red-600" />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {cards.map(({ title, note, links }) => (
              <div key={title} className="rounded-lg border border-black/10 bg-white p-6 shadow-sm">
                <h3 className="text-neutral-800 text-xl font-bold">{title}</h3>
                <div className="mt-2 w-10 h-[2px] bg-red-600" />
                <p className="mt-3 text-neutral-500 text-sm">{note}</p>
                <ul className="mt-4 space-y-2">
                  {links.map(({ label, href }) => (
                    <li key={href}>
                      <a className="text-neutral-800 font-semibold hover:underline underline-offset-4 break-all" href={href}>{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full border-t border-black/10 bg-neutral-50 py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 flex flex-col overflow-hidden rounded-lg border border-black/10 bg-white shadow-sm">
            <div className="p-6">
              <h3 className="text-neutral-800 text-xl font-bold">Our Location</h3>
              <div className="mt-2 w-10 h-[2px] bg-red-600" />
              <p className="mt-3 text-neutral-600 text-sm leading-relaxed">
                House No. 17, Street No. 22, Sector F-6/2, Islamabad, Pakistan
              </p>
            </div>
            <iframe
              title="Nubia Mining Location"
              className="w-full flex-1 min-h-80"
              loading="lazy"
              src="https://www.google.com/maps?q=House+17,+Street+22,+F-6/2,+Islamabad&output=embed"
            />
          </div>

          <div className="lg:col-span-7 rounded-lg border border-black/10 bg-white p-6 md:p-8 shadow-sm">
            <h3 className="text-neutral-800 text-2xl font-bold">Send Us a Message</h3>
            <div className="mt-2 w-10 h-[2px] bg-red-600" />
            <ContactUs />
          </div>
        </div>
      </section>
    </div>
  );
}
