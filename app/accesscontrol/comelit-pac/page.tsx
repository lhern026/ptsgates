import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata(
  "Comelit-PAC | Access Control & Door Entry",
  "Explore Comelit-PAC access control, readers and video door entry with Parking Technical Services in Southern California.",
  "/accesscontrol/comelit-pac",
);

const solutions = [
  {
    name: "PAC access control",
    category: "Across your building",
    description: "Controllers, readers and credentials for managing who can enter. Explore options for individual doors and larger residential or commercial sites.",
    image: "access-control.webp",
    width: 1296,
    height: 864,
    alt: "PAC access controller from the Comelit-PAC range",
  },
  {
    name: "Ultra entry panels",
    category: "At the entrance",
    description: "Modular audio and video entry panels for new projects and upgrades. Explore a configuration suited to your entrances, residents and visitor traffic.",
    image: "ultra.webp",
    width: 1000,
    height: 1000,
    alt: "Visitor using a Comelit Ultra video entry panel",
  },
  {
    name: "Readers & credentials",
    category: "Everyday entry",
    description: "PAC reader and credential options include cards, fobs and compatible mobile access. Match the technology to your users and existing system.",
    image: "pac-readers.webp",
    width: 1084,
    height: 1088,
    alt: "PAC access-control keypad reader",
  },

];

export default function ComelitPage() {
  return (
    <div className="bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 sm:py-20 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-700">Security access control</p>
            <h1 className="mt-5 text-5xl sm:text-6xl">Comelit-PAC</h1>
            <p className="mt-5 max-w-lg text-2xl font-medium leading-snug text-slate-800 sm:text-3xl">A better welcome.<br />A more connected property.</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">Explore PAC access control and Comelit video door entry with Parking Technical Services. Connect everyday access and visitor communication for apartments, gated communities and commercial properties.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact-2" className="site-button">Request a Quote <span aria-hidden="true" className="ml-3">→</span></Link>
              <a href="#solutions" className="inline-flex min-h-[46px] items-center rounded-sm border border-slate-300 px-6 py-3 text-sm font-medium hover:bg-white">Explore Solutions</a>
            </div>
          </div>
          <figure className="overflow-hidden rounded-sm border border-slate-200 bg-white">
            <div className="flex items-center justify-between gap-4 bg-slate-900 px-6 py-5">
              <Image src="/images/comelit/logo.svg" alt="Comelit-PAC" width={121} height={20} className="h-6 w-auto" priority />
              <span className="text-xs tracking-wide text-white">Access control &amp; door entry</span>
            </div>
            <Image src="/images/comelit/steeltouch.webp" alt="Comelit SteelTouch door entry panel with touchscreen keypad" width={1296} height={864} sizes="(max-width: 1023px) 100vw, 600px" className="h-auto w-full" priority />
            <figcaption className="px-6 py-4 text-sm text-slate-600">SteelTouch door entry panel</figcaption>
          </figure>
        </div>
      </section>

      <section id="solutions" aria-labelledby="solutions-heading" className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-700">From the front door to the building</p>
        <h2 id="solutions-heading" className="mt-4 max-w-2xl text-3xl sm:text-4xl">Access and entry, working together.</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {solutions.map((solution) => (
            <article key={solution.name} className="overflow-hidden border border-slate-200 bg-white">
              <div className="relative aspect-square overflow-hidden bg-slate-100">
                <Image src={`/images/comelit/${solution.image}`} alt={solution.alt} width={solution.width} height={solution.height} sizes="(max-width: 767px) 100vw, 400px" className="h-full w-full object-cover" />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-wider text-slate-500">{solution.category}</p>
                <h3 className="mt-3 text-xl">{solution.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{solution.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="mobile-heading" className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:py-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-700">Software &amp; connected access</p>
            <h2 id="mobile-heading" className="mt-4 text-3xl sm:text-4xl">Keep access in your hands.</h2>
            <p className="mt-5 max-w-lg leading-7 text-slate-600">PAC Access Central provides tools for managing access permissions and reviewing activity. Compatible Comelit door entry systems add visitor video calls and remote opening.</p>
          </div>
          <div className="grid content-center gap-5">
            {[
              ["See who’s calling", "Speak with visitors before allowing entry."],
              ["Manage everyday access", "Open compatible doors and gates remotely."],
              ["Manage permissions", "Review access activity and update user permissions with PAC software."],
            ].map(([title, description]) => (
              <div key={title} className="border-b border-slate-200 pb-5">
                <h3 className="text-lg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16 text-center sm:py-20">
        <h2 className="text-3xl sm:text-4xl">Let’s plan your access system.</h2>
        <p className="mt-5 leading-7 text-slate-600">Talk with PTS about your entrances, existing equipment and access needs. We’ll help you explore the right approach for your property.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <Link href="/contact-2" className="site-button">Request a Quote</Link>
          <a href="tel:9518404324" className="inline-flex min-h-[46px] items-center px-4 py-3 text-sm font-medium text-blue-700 hover:underline">Call (951) 840-4324</a>
        </div>
        <a href="https://comelit-pac.co.uk/" target="_blank" rel="noopener noreferrer" className="mt-7 inline-block text-sm text-blue-700 underline underline-offset-4">Explore Comelit-PAC <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
        <p className="mt-8 text-xs leading-6 text-slate-500">Product images courtesy of Comelit Group. Equipment, mobile features and integration options depend on the selected system and property requirements.</p>
      </section>
    </div>
  );
}
